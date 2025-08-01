import React from 'react';
import { faker } from '@faker-js/faker';
import {
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button
} from '@mui/material';

function FeaturedArticles() {
  const articles = Array.from({ length: 3 }, (_, index) => ({
    title: faker.company.catchPhrase(),
    description: faker.lorem.sentence(),
    image: `https://picsum.photos/seed/article${index}/400/200`
  }));

  return (
    <div style={{ marginTop: '2em', textAlign: 'center' }}>
      <Typography variant="h5" gutterBottom>Featured Articles</Typography>
      <Grid container spacing={2} justifyContent="center">
        {articles.map((article, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card sx={{ maxWidth: 345, margin: 'auto' }}>
              <CardMedia
                component="img"
                height="140"
                image={article.image}
                alt={article.title}
              />
              <CardContent>
                <Typography variant="h6">{article.title}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {article.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      
      <Button
        variant="contained"
        color="primary"
        sx={{ marginTop: '1em' }}
      >
        SEE ALL ARTICLES
      </Button>
    </div>
  );
}

export default FeaturedArticles;
