import React, { useState } from 'react';
import { useBlog } from '../context/BlogContext';
import { useNavigate } from 'react-router-dom';

const CreatePost = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const { createPost } = useBlog();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Por favor, completa todos los campos");
      return;
    }

    const success = await createPost(title, content);

    if (success) {
      navigate('/'); 
    } else {
      alert("Hubo un error al publicar el post");
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>✍️ Crear Nuevo Post</h1>

      <form onSubmit={handleSubmit}>
        <label>Título:</label>
        <input 
          placeholder="Escribe un título llamativo" 
          value={title} 
          onChange={e => setTitle(e.target.value)} 
          style={{ 
            display: 'block', 
            margin: '10px 0', 
            width: '100%', 
            padding: '10px',
            borderRadius: '5px',
            border: '1px solid #ccc'
          }} 
        />

        <label>Contenido:</label>
        <textarea 
          placeholder="¿Qué quieres contar hoy?" 
          value={content} 
          onChange={e => setContent(e.target.value)} 
          style={{ 
            display: 'block', 
            margin: '10px 0', 
            width: '100%', 
            padding: '10px',
            borderRadius: '5px',
            border: '1px solid #ccc'
          }} 
          rows="10" 
        />

        <button 
          type="submit" 
          style={{ 
            backgroundColor: '#4CAF50', 
            color: 'white', 
            padding: '10px 20px', 
            border: 'none', 
            borderRadius: '5px', 
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          🚀 Publicar Post
        </button>

        <button 
          type="button" 
          onClick={() => navigate('/')}
          style={{ 
            backgroundColor: 'transparent', 
            color: '#666', 
            padding: '10px 20px', 
            border: 'none', 
            cursor: 'pointer',
            marginLeft: '10px'
          }}
        >
          Cancelar
        </button>
      </form>
    </div>
  );
};

export default CreatePost;