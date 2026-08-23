import { ContentDocumentView } from '../components/content-document';
import { ErrorPage, LoadingPage } from '../components/resource-state';
import { loadWeek, type Manifest, type Week } from '../content/data';
import { useResource } from '../content/use-resource';
import { completedDayCount, firstIncompleteDayId, isDayUnlocked } from '../progress/progress';
import { useProgress } from '../progress/progress-context';

function weekCompletion(manifest: Manifest, weekId: string, completedDayIds: string[]): number {
  const completed = new Set(completedDayIds);
  const week = manifest.weeks.find((candidate) => candidate.id === weekId);
  if (!week) return 0;
  return Array.from({ length: 7 }, (_, index) => `${week.id}-day-${String(index + 1).padStart(2, '0')}`)
    .filter((dayId) => completed.has(dayId)).length;
}

export function RoadmapPage({ manifest }: { manifest: Manifest }) {
  const progress = useProgress();
  const currentDayId = firstIncompleteDayId(manifest, progress);

  return (
    <main className="wide-page" id="main-content">
      <header className="page-heading roadmap-heading">
        <div>
          <h1>The sequence</h1>
          <p>Open a week for its outcome and daily map. Future daily work stays locked until its turn.</p>
        </div>
        <p className="roadmap-count"><strong>{completedDayCount(manifest, progress)}</strong> of {manifest.totals.days} days closed</p>
      </header>

      <ol className="roadmap-list">
        {manifest.weeks.map((week) => {
          const done = weekCompletion(manifest, week.id, progress.completedDayIds);
          const current = currentDayId?.startsWith(week.id) ?? false;
          const status = done === 7 ? 'Complete' : current ? 'Current' : done > 0 ? 'Started' : 'Later';

          return (
            <li className={current ? 'is-current' : ''} key={week.id}>
              <span className="roadmap-number">{String(week.number).padStart(2, '0')}</span>
              <div className="roadmap-main">
                <div className="roadmap-title-row">
                  <div>
                    <h2><a href={`#/week/${week.id}`}>{week.title}</a></h2>
                    <p>{week.mainProject}: {week.milestone.replace(/^Milestone \d+:\s*/i, '')}</p>
                  </div>
                  <span className={`status-label status-label--${status.toLowerCase()}`}>{status}</span>
                </div>
                <div className="week-progress" aria-label={`${done} of 7 days complete`} role="progressbar" aria-valuemin={0} aria-valuemax={7} aria-valuenow={done}>
                  {Array.from({ length: 7 }, (_, index) => <span className={index < done ? 'is-done' : ''} key={index} />)}
                </div>
              </div>
              <a className="row-link" href={`#/week/${week.id}`} aria-label={`Open Week ${week.number}`}>Open</a>
            </li>
          );
        })}
      </ol>
    </main>
  );
}

type ProjectGroup = {
  name: string;
  weeks: Manifest['weeks'];
};

function groupProjects(manifest: Manifest): ProjectGroup[] {
  const groups = new Map<string, Manifest['weeks']>();
  for (const week of manifest.weeks) {
    const existing = groups.get(week.mainProject);
    if (existing) existing.push(week);
    else groups.set(week.mainProject, [week]);
  }
  return [...groups].map(([name, weeks]) => ({ name, weeks }));
}

export function ProjectsPage({ manifest }: { manifest: Manifest }) {
  const groups = groupProjects(manifest);
  return (
    <main className="wide-page" id="main-content">
      <header className="page-heading">
        <h1>Main projects</h1>
        <p>Each row is one project. Its milestones appear in the order you build them.</p>
      </header>

      <div className="project-ledger">
        {groups.map((group, projectIndex) => (
          <section className="project-entry" key={group.name}>
            <header>
              <span>Project {projectIndex + 1}</span>
              <h2>{group.name}</h2>
              <p>{group.weeks.length === 1 ? 'One weekly milestone' : `${group.weeks.length} weekly milestones`}</p>
            </header>
            <ol>
              {group.weeks.map((week) => (
                <li key={week.id}>
                  <div>
                    <span>Week {week.number}</span>
                    <strong>{week.milestone}</strong>
                    <small>{week.title}</small>
                  </div>
                  <a href={`#/project/${week.id}`}>Requirements</a>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </main>
  );
}

function WeekOverview({ manifest, week }: { manifest: Manifest; week: Week }) {
  const progress = useProgress();
  const currentDayId = firstIncompleteDayId(manifest, progress);

  return (
    <main className="reading-page" id="main-content">
      <a className="back-link" href="#/roadmap">Back to the sequence</a>
      <header className="page-heading week-heading">
        <p>Week {week.number}</p>
        <h1>{week.title}</h1>
        <dl>
          <div><dt>Main project</dt><dd>{week.mainProject}</dd></div>
          <div><dt>Milestone</dt><dd>{week.milestone}</dd></div>
        </dl>
      </header>

      <section className="outcome-strip">
        <h2>Outcome</h2>
        <p>{week.outcome}</p>
      </section>

      <ContentDocumentView document={week.overview} manifest={manifest} excludeHeadings={['Daily map', 'Main project', 'Next']} />

      <section className="daily-map" aria-labelledby="daily-map-heading">
        <div className="section-heading-row">
          <div>
            <h2 id="daily-map-heading">Daily map</h2>
            <p>The build slice stays small enough to finish inside the day.</p>
          </div>
          <a className="secondary-button" href={`#/project/${week.id}`}>Project requirements</a>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr><th>Day</th><th>Learn</th><th>Mini project</th><th>Main project slice</th><th><span className="sr-only">Open day</span></th></tr>
            </thead>
            <tbody>
              {week.dailyMap.map((row) => {
                const dayId = `${week.id}-day-${String(row.dayNumber).padStart(2, '0')}`;
                const unlocked = isDayUnlocked(manifest, progress, dayId);
                const current = currentDayId === dayId;
                return (
                  <tr className={current ? 'is-current' : ''} key={dayId}>
                    <th scope="row">{row.weekday}</th>
                    <td>{row.learning}</td>
                    <td>{row.miniProject}</td>
                    <td>{row.mainProjectSlice}</td>
                    <td>{unlocked ? <a href={`#/day/${dayId}`}>{current ? 'Start' : 'Review'}</a> : <span>Later</span>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

function ProjectRequirements({ manifest, week }: { manifest: Manifest; week: Week }) {
  return (
    <main className="reading-page" id="main-content">
      <a className="back-link" href="#/projects">Back to main projects</a>
      <header className="page-heading project-heading">
        <p>{week.mainProject}, Week {week.number}</p>
        <h1>{week.milestone}</h1>
        <span>{week.projectScope.length} scoped requirements</span>
      </header>

      <section className="scope-index" aria-labelledby="scope-heading">
        <h2 id="scope-heading">Scope index</h2>
        <ol>
          {week.projectScope.map((item) => (
            <li key={item.id}><code>{item.id}</code><span>{item.text}</span></li>
          ))}
        </ol>
      </section>

      <ContentDocumentView document={week.project} manifest={manifest} />
    </main>
  );
}

function WeekResourcePage({ manifest, weekId, mode }: { manifest: Manifest; weekId: string; mode: 'week' | 'project' }) {
  const resource = useResource(() => loadWeek(manifest, weekId), [weekId]);
  if (resource.status === 'loading') return <LoadingPage label={mode === 'week' ? 'Opening the week overview' : 'Opening project requirements'} />;
  if (resource.status === 'error') return <ErrorPage error={resource.error} retry={resource.retry} />;
  return mode === 'week'
    ? <WeekOverview manifest={manifest} week={resource.data} />
    : <ProjectRequirements manifest={manifest} week={resource.data} />;
}

export function WeekPage({ manifest, weekId }: { manifest: Manifest; weekId: string }) {
  return <WeekResourcePage manifest={manifest} weekId={weekId} mode="week" />;
}

export function ProjectPage({ manifest, weekId }: { manifest: Manifest; weekId: string }) {
  return <WeekResourcePage manifest={manifest} weekId={weekId} mode="project" />;
}
