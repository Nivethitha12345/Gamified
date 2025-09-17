const API_BASE_URL = 'http://localhost:8000'; // Changed from 3000 to 8000

export interface ProgressData {
  challengeId: string;
  completed: boolean;
  score?: number;
}

export const progressAPI = {
  async saveProgress(data: ProgressData): Promise<any> {
    const token = localStorage.getItem('token');
    
    const response = await fetch(`${API_BASE_URL}/progress`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data)
    });
    
    if (!response.ok) {
      throw new Error('Failed to save progress');
    }
    
    return response.json();
  }
};