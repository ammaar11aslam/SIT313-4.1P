import React from 'react';
import { faker } from '@faker-js/faker';
import {
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box
} from '@mui/material';
import StarIcon from '@mui/icons-material/Star';

function Tutorials() {
  const tutorials = Array.from({ length: 3 }, (_, index) => ({
    title: faker.company.catchPhrase(),
    description: faker.lorem.sentence(),
    author: faker.internet.userName(),
    rating: (Math.random() * (5 - 4) + 4).toFixed(1),
    image: `https://picsum.photos/seed/tutorial${index}/400/200`
  }));

  return (
    <div style={{ marginTop: '2em', textAlign: 'center' }}>
      <Typography variant="h5" gutterBottom>Featured Tutorials</Typography>
      <Grid container spacing={2} justifyContent="center">
        {tutorials.map((tutorial, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card>
              <CardMedia
                component="img"
                height="140"
                image={tutorial.image}
                alt={tutorial.title}
              />
              <CardContent>
                <Typography variant="h6">{tutorial.title}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {tutorial.description}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', mt: 1, justifyContent: 'center' }}>
                  <StarIcon sx={{ color: 'gold', mr: 0.5 }} />
                  <Typography variant="body2" sx={{ mr: 1 }}>
                    {tutorial.rating}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {tutorial.author}
                  </Typography>
                </Box>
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
        SEE ALL TUTORIALS
      </Button>
    </div>
  );
}

export default Tutorials;
