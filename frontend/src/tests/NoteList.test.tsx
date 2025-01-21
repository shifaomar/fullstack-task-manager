import { render, screen, waitFor } from '@testing-library/react';
import NoteList from './NoteList';
import { getAllNotes } from '../services/noteService';

// Mock the `getAllNotes` service function
jest.mock('../services/noteService', () => ({
  getAllNotes: jest.fn(),
}));

describe('NoteList Component', () => {
  it('should display notes after fetching', async () => {
    const mockNotes = [
      { id: 1, text: 'Test Note 1', progress: 'not started' },
      { id: 2, text: 'Test Note 2', progress: 'in progress' },
    ];

    // Mock the API response
    (getAllNotes as jest.Mock).mockResolvedValue(mockNotes);

    render(<NoteList />);

    // Wait for the notes to be displayed
    await waitFor(() => expect(screen.getByText('Test Note 1')).toBeInTheDocument());
    expect(screen.getByText('Test Note 2')).toBeInTheDocument();
  });

  it('should display an error message when fetching notes fails', async () => {
    // Mock the API to simulate an error
    (getAllNotes as jest.Mock).mockRejectedValue(new Error('Failed to fetch notes'));

    render(<NoteList />);

    // Wait for the error message to be displayed
    await waitFor(() => expect(screen.getByText('Failed to fetch notes')).toBeInTheDocument());
  });

  it('should display loading message while fetching notes', () => {
    // Mock the API to simulate loading
    (getAllNotes as jest.Mock).mockResolvedValueOnce(undefined);

    render(<NoteList />);

    expect(screen.getByText(/Loading.../i)).toBeInTheDocument();
  });
});
