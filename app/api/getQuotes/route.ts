import { NextResponse } from 'next/server';

interface JsonGPTResponse {
  choices?: Array<{
    message: {
      content: string;
    };
  }>;
  [key: string]: unknown;
}

interface ErrorResponse {
  error: string;
  message: string;
}

export async function POST(): Promise<NextResponse<JsonGPTResponse | ErrorResponse>> {
  try {
    console.log('Attempting to fetch quotes from JsonGPT API...');
    
    const response = await fetch('https://jsongpt.com/api/v1/gpt', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt: 'Generate 7 motivational quotes',
      }),
    });

    console.log('Response status:', response.status);
    console.log('Response headers:', Object.fromEntries(response.headers.entries()));

    if (!response.ok) {
      const errorText = await response.text();
      console.error('API Error Response:', errorText);
      
      // Return fallback quotes if API fails
      console.log('API failed, returning fallback quotes...');
      const fallbackQuotes = [
        "The only way to do great work is to love what you do. - Steve Jobs",
        "Innovation distinguishes between a leader and a follower. - Steve Jobs", 
        "Your limitation—it's only your imagination.",
        "Push yourself, because no one else is going to do it for you.",
        "Great things never come from comfort zones.",
        "Dream it. Wish it. Do it.",
        "Success doesn't just find you. You have to go out and get it."
      ];
      
      return NextResponse.json({
        choices: [{
          message: {
            content: fallbackQuotes.join('\n')
          }
        }]
      });
    }

    const data: JsonGPTResponse = await response.json();
    console.log('Received data:', data);
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching quotes:', error);
    
    // Return fallback quotes on any error
    console.log('Network error, returning fallback quotes...');
    const fallbackQuotes = [
      "The only way to do great work is to love what you do. - Steve Jobs",
      "Innovation distinguishes between a leader and a follower. - Steve Jobs", 
      "Your limitation—it's only your imagination.",
      "Push yourself, because no one else is going to do it for you.",
      "Great things never come from comfort zones.",
      "Dream it. Wish it. Do it.",
      "Success doesn't just find you. You have to go out and get it."
    ];
    
    return NextResponse.json({
      choices: [{
        message: {
          content: fallbackQuotes.join('\n')
        }
      }]
    });
  }
}
