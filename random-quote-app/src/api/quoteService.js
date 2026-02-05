const API_URL = import.meta.env.VITE_API_URL;
console.log("API_URL:", API_URL);
// Fetch all quotes
export const getAllQuotes = async () => {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error(`Failed to fetch quotes: ${response.status}`);
        return await response.json();
    } catch (error) {
        console.error("Error fetching quotes:", error);
        throw error;
    }
};

// Fetch quotes by category
export const getQuotesByCategory = async (category) => {
    try {
        const url = category === 'all' ? API_URL : `${API_URL}?category=${category}`;
        const response = await fetch(url);
        if (!response.ok) throw new Error(`Failed to fetch quotes by category: ${response.status}`);
        return await response.json();
    } catch (error) {
        console.error("Error fetching quotes by category:", error);
        throw error;
    }
};

// Add a new quote
export const addQuote = async (quote) => {
    try {
        // Make sure quote doesn't include an 'id'
        const { id, ...quoteData } = quote;

        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(quoteData),
        });

        if (!response.ok) throw new Error(`Failed to add quote: ${response.status}`);
        return await response.json();
    } catch (error) {
        console.error("Error adding quote:", error);
        throw error;
    }
};
