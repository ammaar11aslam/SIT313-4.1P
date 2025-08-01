import React from 'react';
import './App.css';

import Header from './components/Header';
import FeaturedArticles from './components/FeaturedArticles';
import Tutorials from './components/Tutorials';
import Footer from './components/Footer';

import { Container, Box } from '@mui/material';

function App() {
  return (
    <div className="App">
      <Header />
      <Box
        sx={{
          width: '100%',
          height: '250px',
          backgroundImage: 'url(https://picsum.photos/1200/250?tech)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          marginBottom: '2em'
        }}
      />

      <Container>
        <FeaturedArticles />
        <Tutorials />
      </Container>

      <Footer />
    </div>
  );
}

export default App;
