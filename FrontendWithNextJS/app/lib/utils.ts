// Utility functions for the application

export function getStatusColor(status: string) {
  switch (status) {
    case 'Completed': return 'success';
    case 'In Progress': return 'warning';
    case 'Pending': return 'info';
    default: return 'default';
  }
}

export function getPriorityColor(priority: string) {
  switch (priority) {
    case 'High': return 'error';
    case 'Medium': return 'warning';
    case 'Low': return 'success';
    default: return 'default';
  }
}

export function formatDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  } catch {
    return dateString;
  }
}

// Helper for task status display
export function getStatusDisplay(status: string): string {
  const statusMap: Record<string, string> = {
    'completed': 'Completed',
    'in-progress': 'In Progress',
    'pending': 'Pending'
  };
  return statusMap[status.toLowerCase()] || status;
}

// Helper for priority display
export function getPriorityDisplay(priority: string): string {
  const priorityMap: Record<string, string> = {
    'high': 'High',
    'medium': 'Medium',
    'low': 'Low'
  };
  return priorityMap[priority.toLowerCase()] || priority;
}
