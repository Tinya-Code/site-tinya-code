import { action } from '@tinya-code/gas-admin';

function safeRows(repo) {
  if (!repo || typeof repo.list !== 'function') return [];
  const res = repo.list({ page: 1, size: 200 });
  return Array.isArray(res?.rows) ? res.rows : [];
}

function countBy(rows, key, labels) {
  const counts = {};
  for (const row of rows) {
    const k = String(row?.[key] || 'unknown');
    counts[k] = (counts[k] || 0) + 1;
  }
  return Object.entries(labels).map(([k, label]) => ({
    label,
    value: counts[k] || 0,
  }));
}

export const dashboardAction = action('dashboard', {
  access: { read: ['staff', 'admin', 'superadmin', 'root'] },
  run({ db }) {
    const clients = safeRows(db.clients);
    const projects = safeRows(db.projects);
    const tasks = safeRows(db.tasks);
    const events = safeRows(db.events);
    const ideas = safeRows(db.ideas);
    const knowledge = safeRows(db.knowledge);

    const todayIso = new Date().toISOString().slice(0, 10);

    const activeLeads = clients.filter((c) => c.stage === 'lead' || c.stage === 'contacted' || c.stage === 'proposal').length;
    const activeProjects = projects.filter((p) => p.status !== 'completed' && p.status !== 'paused').length;
    const pendingTasks = tasks.filter((t) => t.status !== 'done').length;
    const upcomingEvents = events.filter((e) => e.status !== 'cancelled' && String(e.startDate || '').slice(0, 10) >= todayIso).length;
    const openIdeas = ideas.filter((i) => i.status !== 'archived').length;
    const resourcesToReview = knowledge.filter((k) => k.reviewStatus === 'to_review').length;
    const projectedRevenue = projects.reduce((sum, p) => {
      const amount = Number(p.amount) || 0;
      const paid = Number(p.paidAmount) || 0;
      return sum + Math.max(0, amount - paid);
    }, 0);

    const tasksByStatus = countBy(tasks, 'status', {
      backlog: 'Backlog',
      todo: 'Por hacer',
      in_progress: 'En curso',
      review: 'Revisión',
      done: 'Listo',
    });

    const clientsByStage = countBy(clients, 'stage', {
      lead: 'Lead',
      contacted: 'Contactado',
      proposal: 'Propuesta',
      active: 'Activo',
      paused: 'Pausado',
      lost: 'Perdido',
    });

    const recentLeads = [...clients]
      .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')))
      .slice(0, 5)
      .map((c) => ({
        id: c.id,
        name: c.name,
        company: c.company || 'Independiente',
        stage: c.stage || 'lead',
        interestedService: c.interestedService || 'Orientación',
      }));

    const upcomingDeadlines = [...tasks]
      .filter((t) => t.status !== 'done' && t.dueDate)
      .sort((a, b) => String(a.dueDate || '').localeCompare(String(b.dueDate || '')))
      .slice(0, 5)
      .map((t) => ({
        id: t.id,
        title: t.title,
        priority: t.priority || 'medium',
        dueDate: String(t.dueDate).slice(0, 10),
        assignee: t.assignee || 'Equipo',
      }));

    return {
      totalClients: clients.length,
      activeLeads,
      activeProjects,
      pendingTasks,
      upcomingEvents,
      openIdeas,
      resourcesToReview,
      projectedRevenue,
      tasksByStatus,
      clientsByStage,
      recentLeads,
      upcomingDeadlines,
    };
  },
});
