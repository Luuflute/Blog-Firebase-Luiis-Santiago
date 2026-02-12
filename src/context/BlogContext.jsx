import React, { createContext, useReducer, useEffect, useContext } from 'react';
import { db } from '../firebase'; 
import { collection, getDocs, addDoc } from 'firebase/firestore';

const initialState = { posts: [], loading: true, error: null };

const blogReducer = (state, action) => {
  switch (action.type) {
    case 'SET_POSTS': 
      return { ...state, posts: action.payload, loading: false };
    case 'ADD_POST': 
      return { ...state, posts: [action.payload, ...state.posts] };
    case 'SET_LOADING': 
      return { ...state, loading: action.payload };
    case 'SET_ERROR': 
      return { ...state, error: action.payload, loading: false };
    default: 
      return state;
  }
};

const BlogContext = createContext();

export const BlogProvider = ({ children }) => {
  const [state, dispatch] = useReducer(blogReducer, initialState);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "posts"));
        const postsData = querySnapshot.docs.map(doc => ({ 
          id: doc.id, 
          ...doc.data() 
        }));
        dispatch({ type: 'SET_POSTS', payload: postsData });
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: "Error al cargar" });
      }
    };
    fetchPosts();
  }, []);

  const createPost = async (title, content) => {
    try {
      const newPost = { title, content, createdAt: new Date() };
      const docRef = await addDoc(collection(db, "posts"), newPost);
      dispatch({ type: 'ADD_POST', payload: { id: docRef.id, ...newPost } });
      return true;
    } catch (error) { 
      return false; 
    }
  };

  return (
    <BlogContext.Provider value={{ ...state, createPost }}>
      {children}
    </BlogContext.Provider>
  );
};

export const useBlog = () => useContext(BlogContext);