import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import NoteList from '../components/NoteList';
import { getAllNotes } from '../services/noteService';
import React from 'react';

// Mock the `getAllNotes` service function
jest.mock('../services/noteService', () => ({
  getAllNotes: jest.fn(),
}));

describe('NoteList Component', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });
  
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

  it('should update the status of a note and display the updated status', async () => {
    const mockNotes = [{ id: 1, text: 'Test Note', progress: 'not started' }];
    (getAllNotes as jest.Mock).mockResolvedValue(mockNotes);

    render(<NoteList />);

    await waitFor(() => expect(screen.getByText('Test Note')).toBeInTheDocument());

    // Simulate updating the status
    const updateStatusButton = screen.getByText(/Update Status/i); // Assuming such a button exists
    fireEvent.click(updateStatusButton);

    // Mock the updated API response
    (getAllNotes as jest.Mock).mockResolvedValue([{ id: 1, text: 'Test Note', progress: 'in progress' }]);
    await waitFor(() => expect(screen.getByText('in progress')).toBeInTheDocument());
  });

  it('should filter the notes based on their status', async () => {
    const mockNotes = [
        { id: 1, text: 'Task 1', progress: 'not started' },
        { id: 2, text: 'Task 2', progress: 'in progress' },
        { id: 3, text: 'Task 3', progress: 'done' },
    ];
    (getAllNotes as jest.Mock).mockResolvedValue(mockNotes);

    render(<NoteList />);

    // Simulate selecting a filter (e.g., dropdown or button)
    const filterDropdown = screen.getByLabelText(/Filter by Status/i); // Assuming a dropdown exists
    fireEvent.change(filterDropdown, { target: { value: 'in progress' } });

    // Verify that only filtered tasks are displayed
    await waitFor(() => expect(screen.getByText('Task 2')).toBeInTheDocument());
    expect(screen.queryByText('Task 1')).toBeNull();
    expect(screen.queryByText('Task 3')).toBeNull();
  });
});
