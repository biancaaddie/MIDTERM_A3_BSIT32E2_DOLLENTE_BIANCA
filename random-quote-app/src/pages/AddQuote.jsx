import React from 'react';
import { useNavigate } from 'react-router-dom';
import AddQuoteForm from '../components/AddQuoteForm';
import { addQuote } from '../api/quoteService';

const AddQuote = () => {
    const navigate = useNavigate(); // Hook for navigation

    // Wrap handleAddQuote to return a promise so the form can wait for completion
    const handleAddQuote = async (newQuote) => {
        try {
            console.log("Adding quote from page:", newQuote); // Debug log
            const addedQuote = await addQuote(newQuote);
            console.log("Quote added successfully:", addedQuote);
            alert('Quote added successfully!');
            navigate('/'); // Redirect to Home
        } catch (error) {
            console.error("Failed to add quote:", error);
            alert('Failed to add quote. Check console for details.');
            throw error; // Re-throw so form can handle it
        }
    };

    return (
        <div className="add-quote-page">
            <AddQuoteForm onAdd={handleAddQuote} />
        </div>
    );
};

export default AddQuote;
