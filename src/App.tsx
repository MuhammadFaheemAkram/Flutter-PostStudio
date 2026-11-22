import { useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { toBlob } from 'html-to-image';
import { CaptionPanel } from './components/CaptionPanel';
import { HeightMeter } from './components/HeightMeter';
import { EditorPanel } from './editor/EditorPanel';
import { padNumber } from './lib/factories';
import { projects } from './projects';
import { PostRenderer } from './renderer/PostRenderer';
import type { RenderablePost } from './types/post';

const CANVAS_BG = '#F6F8FB';
/** Upper bound on waiting for a paint, for when rAF is paused (hidden tab). */
const FRAME_FALLBACK_MS = 120;

function clonePost(post: RenderablePost): RenderablePost {
  return JSON.parse(JSON.stringify(post)) as RenderablePost;
}

function filenameFor(post: RenderablePost): string {
  return `flutter-${post.project.id}-post-${padNumber(post.postNumber.current)}.png`;
}

/**
 * Waits for two frames so layout and highlighting have settled. A timer is
 * always armed too: `requestAnimationFrame` never fires in a hidden tab, and a
 * batch export would otherwise hang the moment you switched away.
 */
function nextPaint(): Promise<void> {
  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (!settled) {
        settled = true;
        resolve();
      }
    };
    if (!document.hidden) {
      requestAnimationFrame(() => requestAnimationFrame(finish));
    }
    window.setTimeout(finish, FRAME_FALLBACK_MS);
  });
}

async function elementToBlob(element: HTMLElement): Promise<Blob> {
  const rect = element.getBoundingClientRect();
  const blob = await toBlob(element, {
    width: Math.ceil(rect.width),
    height: Math.ceil(rect.height),
    pixelRatio: 2,
    cacheBust: true,
    backgroundColor: CANVAS_BG,
  });
  if (!blob) {
    throw new Error('PNG export failed.');
  }
  return blob;
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = filename;
  link.href = url;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Renders a post off-screen at full width and captures it. */
async function renderPostToBlob(post: RenderablePost): Promise<Blob> {
  const container = document.createElement('div');
  Object.assign(container.style, { position: 'fixed', left: '-100000px', top: '0', width: '1080px' });
  document.body.appendChild(container);
  const root = createRoot(container);
  try {
    root.render(<PostRenderer post={post} />);
    await document.fonts.ready;
    await nextPaint();
    const canvas = container.querySelector<HTMLElement>('.post-canvas');
    if (!canvas) {
      throw new Error('Off-screen canvas not found.');
    }
    return await elementToBlob(canvas);
  } finally {
    root.unmount();
    container.remove();
  }
}

function initialSelection(params: URLSearchParams) {
  let projectIndex = projects.findIndex((project) => project.meta.id === params.get('project'));
  if (projectIndex < 0) {
    projectIndex = 0;
  }
  const wanted = Number(params.get('post'));
  let postIndex = projects[projectIndex].posts.findIndex((post) => post.postNumber.current === wanted);
  if (postIndex < 0) {
    postIndex = 0;
  }
  return { projectIndex, postIndex };
}

function App() {
  const params = useMemo(() => new URLSearchParams(window.location.search), []);
  const screenshotMode = params.get('screenshot') === 'true';
  const initial = useMemo(() => initialSelection(params), [params]);

  const [projectIndex, setProjectIndex] = useState(initial.projectIndex);
  const [postIndex, setPostIndex] = useState(initial.postIndex);
  const [draft, setDraft] = useState(() => clonePost(projects[initial.projectIndex].posts[initial.postIndex]));
  const [exportStatus, setExportStatus] = useState('');
  const canvasRef = useRef<HTMLDivElement>(null);

  const select = (nextProject: number, nextPost: number) => {
    setProjectIndex(nextProject);
    setPostIndex(nextPost);
    setDraft(clonePost(projects[nextProject].posts[nextPost]));
    setExportStatus('');
    const url = new URL(window.location.href);
    url.searchParams.set('project', projects[nextProject].meta.id);
    url.searchParams.set('post', String(projects[nextProject].posts[nextPost].postNumber.current));
    window.history.replaceState(null, '', url);
  };

  const handleExport = async () => {
    if (!canvasRef.current) {
      return;
    }
    setExportStatus('Exporting…');
    try {
      await document.fonts.ready;
      await nextPaint();
      const filename = filenameFor(draft);
      downloadBlob(await elementToBlob(canvasRef.current), filename);
      setExportStatus(`Downloaded ${filename}`);
    } catch (error) {
      console.error(error);
      setExportStatus('Export failed');
    }
  };

  const handleExportAll = async () => {
    const project = projects[projectIndex];
    setExportStatus(`Exporting ${project.posts.length} posts…`);
    try {
      for (const post of project.posts) {
        downloadBlob(await renderPostToBlob(post), filenameFor(post));
        await new Promise((resolve) => window.setTimeout(resolve, 400));
      }
      setExportStatus(`Downloaded ${project.posts.length} posts from ${project.meta.name}`);
    } catch (error) {
      console.error(error);
      setExportStatus('Batch export failed');
    }
  };

  if (screenshotMode) {
    return (
      <div className="screenshot-shell">
        <PostRenderer ref={canvasRef} post={draft} />
      </div>
    );
  }

  return (
    <div className="studio-shell">
      <EditorPanel
        projects={projects}
        projectIndex={projectIndex}
        postIndex={postIndex}
        post={draft}
        onSelectProject={(index) => select(index, 0)}
        onSelectPost={(index) => select(projectIndex, index)}
        onPostChange={(post) => {
          setDraft(post);
          setExportStatus('');
        }}
        onReset={() => select(projectIndex, postIndex)}
        onExport={handleExport}
        onExportAll={handleExportAll}
        exportStatus={exportStatus}
      />
      <div className="canvas-wrap">
        <div className="canvas-column">
          <PostRenderer ref={canvasRef} post={draft} />
          <HeightMeter target={canvasRef} />
          {draft.linkedInCaption ? <CaptionPanel text={draft.linkedInCaption} /> : null}
        </div>
      </div>
    </div>
  );
}

export default App;
