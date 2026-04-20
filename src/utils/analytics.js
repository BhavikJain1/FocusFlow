// analytics.js
export const generateInsights = (tasks) => {
  if (!tasks || tasks.length === 0) return [];

  const insights = [];
  const now = new Date();

  // 1. Coding vs Study tasks
  const codingTasks = tasks.filter(t => t.type === 'coding');
  const studyTasks = tasks.filter(t => t.type === 'study');
  
  if (codingTasks.length > studyTasks.length * 2) {
    insights.push({
      type: 'warning',
      message: 'You are focusing heavily on coding. Do not forget to balance your theoretical study tasks.'
    });
  } else if (studyTasks.length > codingTasks.length * 2) {
    insights.push({
      type: 'warning',
      message: 'You are focusing heavily on studying. Make sure to get some hands-on coding practice.'
    });
  }

  // 2. Missed Deadlines
  const missedDeadlines = tasks.filter(t => {
    if (t.completed || !t.deadline) return false;
    return new Date(t.deadline) < now;
  });

  if (missedDeadlines.length > 0) {
    insights.push({
      type: 'danger',
      message: `You have ${missedDeadlines.length} overdue task(s). Consider rescheduling or prioritizing them.`
    });
  }

  // 3. Most Neglected Subject
  const pendingTasks = tasks.filter(t => !t.completed);
  if (pendingTasks.length > 0) {
    const subjectCounts = pendingTasks.reduce((acc, task) => {
      const subject = task.subject || 'General';
      acc[subject] = (acc[subject] || 0) + 1;
      return acc;
    }, {});

    let mostNeglected = null;
    let maxCount = 0;
    
    for (const [subject, count] of Object.entries(subjectCounts)) {
      if (count > maxCount) {
        maxCount = count;
        mostNeglected = subject;
      }
    }

    if (mostNeglected && maxCount >= 3) {
      insights.push({
        type: 'info',
        message: `You have a pile-up of ${maxCount} pending tasks in "${mostNeglected}". Might want to tackle this subject next!`
      });
    }
  }

  // 4. Productivity compliment
  const completedTasks = tasks.filter(t => t.completed);
  if (completedTasks.length > 0 && pendingTasks.length === 0) {
    insights.push({
      type: 'success',
      message: 'Amazing job! You have cleared all your tasks. Time for a well-deserved break.'
    });
  }

  return insights;
};
