package com.example.cis4900.spring.template.controllers;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;  // works with JUnit 5 
 


import com.example.cis4900.spring.template.notes.NotesService;
import com.example.cis4900.spring.template.notes.models.Note;


/*
 * This file will look very similar to NotesServiceImplTest.java however that file tests NotesDao and NotesServiceImpl's inteactions
 * while this file tests NotesServices and NotesController interactions 
 */
@ExtendWith(MockitoExtension.class)  //Inits all @Mocks and @InjectMocks before each @Test, a more modern approach to @BeforeEach
public class NotesControllerTest 
{

    @Mock
    private NotesService notesService;  //extendwith will initalize this before each @Test

    @InjectMocks NotesController notesController;   //extendwith will initalize this before each @Test

    @Test
    public void testAddNote() {
        Note newNote = new Note();
        when(notesService.addNote(newNote)).thenReturn("Saved");

        String result = notesService.addNote(newNote);

        assertEquals("Saved", result);
        verify(notesService, times(1)).addNote(newNote);
    }

    // come back to this file and the rest of the tests after email reply 
    // @Test
    // public void testGetNote() {
    //     Note newNote = new Note();
    //     newNote.setId(1);
    //     newNote.setText("Test newNote");
    //     newNote.setProgress("newNote in Progress");
    //     when(notesService.getNote(1)).thenReturn(newNote);

    //     // Note response = notesController.getNote(1); 
    // }
}