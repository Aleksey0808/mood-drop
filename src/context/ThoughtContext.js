import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ThoughtContext = createContext();

export const ThoughtProvider = ({ children }) => {
  const [thoughts, setThoughts] = useState([]); 

  useEffect(() => {
    const loadData = async () => {
      try {
        const [storedThoughts, storedIncome, storedExpenses] = await Promise.all([
          AsyncStorage.getItem('thoughts'),
        ]);

        if (storedThoughts) setThoughts(JSON.parse(storedThoughts));
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };

    loadData();
  }, []);

  useEffect(() => {
    const saveData = async () => {
      try {
        await Promise.all([
          AsyncStorage.setItem('thoughts', JSON.stringify(thoughts)),
        ]);
      } catch (error) {
        console.error('Error saving data:', error);
      }
    };

    saveData();
  }, [thoughts]);

  const addThought = async (item) => {
    const newThought = {
      id: Date.now().toString(),
      notes: item.notes,
      smiley: item.smiley,
      felleng: item.felleng,
    };
    const updatedThoughts = [...thoughts, newThought];
    setThoughts(updatedThoughts);
  };

  const updateThought = (updatedThought) => {
    setThoughts((prevThoughts) =>
      prevThoughts.map((thought) => (thought.id === updatedThought.id ? updatedThought : thought))
    );
  };

  const deleteThought = (thoughtId) => {
    const updatedThoughts = thoughts.filter((thought) => thought.id !== thoughtId);
    setThoughts(updatedThoughts);
  };

  return (
    <ThoughtContext.Provider
      value={{
        thoughts,
        addThought,
        updateThought,
        deleteThought,
      }}
    >
      {children}
    </ThoughtContext.Provider>
  );
};

export const useThought = () => useContext(ThoughtContext);