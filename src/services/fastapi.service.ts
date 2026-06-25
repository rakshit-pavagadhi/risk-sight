import axios from 'axios';

export class FastApiService {
  async analyzeQuote(quoteId: string) {
    try {
      // Mocking the FastAPI call logic.
      // In production, replace the URL with process.env.FASTAPI_URL
      // const response = await axios.post('http://localhost:8000/analyze', { quote_id: quoteId });
      // return response.data;

      // Simulated Delay and Mock Response
      return await new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            risk: "Medium",
            missing_items: ["Structural drawings", "Load requirements"],
            confidence: 91
          });
        }, 1000);
      });
    } catch (error) {
      const err: any = new Error('Failed to communicate with FastAPI');
      err.isFastApiError = true;
      throw err;
    }
  }
}