'use client';

import { useState } from 'react';
import React from 'react';

interface Quote {
  text: string;
  id: number;
}

interface ApiResponse {
  choices?: Array<{
    message: {
      content: string;
    };
  }>;
  error?: string;
  message?: string;
  [key: string]: unknown;
}

export default function Home(): React.JSX.Element {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const generateQuotes = async (): Promise<void> => {
    setLoading(true);
    setError(null);
    
    try {
      console.log('Calling API route...');
      const response = await fetch('/api/getQuotes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      console.log('API route response status:', response.status);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
        console.error('API route error:', errorData);
        throw new Error(errorData.message || errorData.error || `HTTP ${response.status}`);
      }

      const data: ApiResponse = await response.json();
      console.log('Received data from API route:', data);
      
      if (data.error) {
        throw new Error(data.message || data.error);
      }
      
      // Extract quotes from the response
      let quotesArray: string[] = [];
      
      if (data.choices && data.choices[0] && data.choices[0].message) {
        const content = data.choices[0].message.content;
        console.log('Raw content:', content);
        // Parse the content to extract individual quotes
        quotesArray = content.split('\n').filter((line: string) => 
          line.trim() && line.length > 10 // Filter out very short lines
        ).map((quote: string) => quote.replace(/^\d+\.\s*/, '').trim());
      } else if (Array.isArray(data)) {
        quotesArray = data.map(String);
      } else if (typeof data === 'string') {
        quotesArray = (data as string).split('\n').filter((line: string) => line.trim());
      }

      console.log('Processed quotes array:', quotesArray);

      // Convert to Quote objects with unique IDs
      const quotesWithIds: Quote[] = quotesArray.map((text: string, index: number) => ({
        text,
        id: Date.now() + index
      }));

      setQuotes(quotesWithIds);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
      console.error('Error in generateQuotes:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <main className="main">
        <h1 className="title">
          Motivational Quotes Generator
        </h1>
        
        <p className="description">
          Click the button below to generate inspiring quotes to brighten your day!
        </p>

        <div className="button-container">
          <button 
            onClick={generateQuotes} 
            disabled={loading}
            className={`generate-button ${loading ? 'loading' : ''}`}
            type="button"
          >
            {loading ? 'Generating...' : 'Generate Quotes'}
          </button>
        </div>

        {error && (
          <div className="error" role="alert">
            <p>Error: {error}</p>
          </div>
        )}

        {quotes.length > 0 && (
          <div className="quotes-container">
            <h2>Your Motivational Quotes:</h2>
            <ul className="quotes-list">
              {quotes.map((quote) => (
                <li key={quote.id} className="quote-item">
                  <span className="quote-text">&ldquo;{quote.text.replace(/["""]/g, '')}&rdquo;</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </main>

      <style jsx>{`
        .container {
          min-height: 100vh;
          padding: 0 2rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          font-family: -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Oxygen,
            Ubuntu, Cantarell, Fira Sans, Droid Sans, Helvetica Neue, sans-serif;
        }

        .main {
          padding: 2rem 0;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          max-width: 800px;
          width: 100%;
        }

        .title {
          margin: 0 0 1rem;
          line-height: 1.15;
          font-size: 3rem;
          text-align: center;
          color: white;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }

        .description {
          margin: 0 0 2rem;
          line-height: 1.5;
          font-size: 1.25rem;
          text-align: center;
          color: rgba(255, 255, 255, 0.9);
          max-width: 600px;
        }

        .button-container {
          margin: 2rem 0;
        }

        .generate-button {
          background: linear-gradient(45deg, #ff6b6b, #ee5a24);
          border: none;
          border-radius: 50px;
          padding: 1rem 2rem;
          font-size: 1.1rem;
          font-weight: 600;
          color: white;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
          min-width: 200px;
        }

        .generate-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
        }

        .generate-button:active {
          transform: translateY(0);
        }

        .generate-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none;
        }

        .generate-button.loading {
          background: linear-gradient(45deg, #95a5a6, #7f8c8d);
        }

        .error {
          background: rgba(231, 76, 60, 0.1);
          border: 1px solid #e74c3c;
          border-radius: 8px;
          padding: 1rem;
          margin: 1rem 0;
          color: #c0392b;
          text-align: center;
        }

        .quotes-container {
          width: 100%;
          max-width: 700px;
          margin-top: 2rem;
          background: rgba(255, 255, 255, 0.95);
          border-radius: 15px;
          padding: 2rem;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
          backdrop-filter: blur(10px);
        }

        .quotes-container h2 {
          color: #2c3e50;
          text-align: center;
          margin-bottom: 1.5rem;
          font-size: 1.5rem;
        }

        .quotes-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .quote-item {
          background: linear-gradient(135deg, #f8f9fa, #e9ecef);
          margin: 1rem 0;
          padding: 1.5rem;
          border-radius: 12px;
          border-left: 4px solid #667eea;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          transition: transform 0.2s ease;
        }

        .quote-item:hover {
          transform: translateX(4px);
        }

        .quote-text {
          font-size: 1.1rem;
          line-height: 1.6;
          color: #2c3e50;
          font-style: italic;
        }

        @media (max-width: 768px) {
          .title {
            font-size: 2rem;
          }
          
          .description {
            font-size: 1rem;
          }
          
          .container {
            padding: 0 1rem;
          }
          
          .quotes-container {
            padding: 1rem;
          }
          
          .quote-item {
            padding: 1rem;
          }
        }
      `}</style>
    </div>
  );
}
