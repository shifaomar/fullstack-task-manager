import { render, screen, waitFor } from '@testing-library/react';
import NoteCount from '../components/NoteCount';
import { getNoteCount } from '../services/noteService';
import React from 'react';

// Mock the `getNoteCount` service function
jest.mock('../services/noteService', () => ({
  getNoteCount: jest.fn(),
}));

describe('NoteCount Component', () => {
  it('should display the note count', async () => {
    const mockCount = 5;

    // Mock the API response
    (getNoteCount as jest.Mock).mockResolvedValue(mockCount);

    render(<NoteCount refreshKey={0} />);

    // Wait for the note count to be fetched and displayed
    await waitFor(() => expect(screen.getByText(`Note Count = ${mockCount}`)).toBeInTheDocument());
  });

  it('should show loading text while fetching note count', () => {
    // Mock the API to simulate loading
    (getNoteCount as jest.Mock).mockResolvedValueOnce(undefined);

    render(<NoteCount refreshKey={0} />);

    expect(screen.getByText(/Loading.../i)).toBeInTheDocument();
  });
});