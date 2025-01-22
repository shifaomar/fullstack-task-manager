import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import AddNote from '../components/AddNote';
import { addNote } from '../services/noteService';
import React from 'react';

// Mock the `addNote` service function
jest.mock('../services/noteService', () => ({
  addNote: jest.fn(),
}));

describe('AddNote Component', () => {
  it('should call addNote when the form is submitted', async () => {
    const onNoteAdded = jest.fn(); // Mock the callback
    const mockNote = { text: 'Test Note', progress: 'not started' };

    // Mock successful API call
    (addNote as jest.Mock).mockResolvedValue('Note added successfully');

    render(<AddNote onNoteAdded={onNoteAdded} />);

    // Find the textarea and button
    const textarea = screen.getByLabelText(/Text/i);
    const button = screen.getByText(/Add Note/i);

    // Simulate user input and form submission
    fireEvent.change(textarea, { target: { value: mockNote.text } });
    fireEvent.click(button);

    // Wait for the `addNote` function to be called
    await waitFor(() => expect(addNote).toHaveBeenCalledWith(mockNote));

    // Verify that the callback `onNoteAdded` is called
    expect(onNoteAdded).toHaveBeenCalled();
  });

  it('should clear the input field after adding a note', async () => {
    const onNoteAdded = jest.fn();
    const mockNote = { text: 'Test Note', progress: 'not started' };

    (addNote as jest.Mock).mockResolvedValue('Note added successfully');

    render(<AddNote onNoteAdded={onNoteAdded} />);

    const textarea = screen.getByLabelText(/Text/i);
    const button = screen.getByText(/Add Note/i);

    fireEvent.change(textarea, { target: { value: mockNote.text } });
    fireEvent.click(button);

    // Check if the textarea is cleared after form submission
    await waitFor(() => expect(textarea).toHaveValue(''));
  });
});
