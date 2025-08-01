// client/src/pages/HomePage.jsx
import React from 'react';
import { Box, Typography, Button, Container, Grid, Paper } from '@mui/material';
import { motion } from 'framer-motion';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import FastfoodIcon from '@mui/icons-material/Fastfood';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EditNoteIcon from '@mui/icons-material/EditNote';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
};

const HomePage = () => {
  return (
    <Box>
      {/* --- HERO SECTION CORREGIDA --- */}
      <Box 
        sx={{
          pt: { xs: 8, md: 12 }, // Padding superior responsive
          pb: { xs: 8, md: 12 }, // Padding inferior responsive
          minHeight: '70vh',
          display: 'flex',
          alignItems: 'center',
          background: 'linear-gradient(45deg, #1a237e 30%, #0d47a1 90%)',
          color: 'white',
        }}
      >
        <Container maxWidth="md">
          <motion.div variants={containerVariants} initial="hidden" animate="visible">
            <Box textAlign="center">
              <motion.div variants={itemVariants}>
                {/* Tipografía responsive: h1 en pantallas grandes, h3 en pequeñas */}
                <Typography 
                  variant="h1" 
                  component="h1" 
                  sx={{ 
                    mb: 2,
                    fontSize: { xs: '2.5rem', sm: '3rem', md: '3.5rem' }
                  }}
                >
                  La carta de tu bar, a un clic.
                </Typography>
              </motion.div>
              <motion.div variants={itemVariants}>
                <Typography 
                  variant="h5" 
                  component="p" 
                  sx={{ 
                    mb: 4, 
                    maxWidth: '700px', 
                    mx: 'auto',
                    fontSize: { xs: '1rem', md: '1.25rem' }
                  }}
                >
                  Digitaliza tu menú y recibe pedidos directamente en tu WhatsApp. Fácil para ti, rápido para tus clientes.
                </Typography>
              </motion.div>
              <motion.div variants={itemVariants}>
                <Button 
                  variant="contained" 
                  color="secondary" 
                  size="large" 
                  endIcon={<ArrowForwardIcon />}
                  onClick={() => {
                    document.getElementById('features-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Descubre cómo
                </Button>
              </motion.div>
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* --- FEATURES SECTION CORREGIDA --- */}
      <Box component="section" id="features-section" sx={{ py: { xs: 6, md: 10 } }}>
        <Container maxWidth="lg">
          <Typography variant="h3" component="h2" align="center" gutterBottom>
            Una solución pensada para ti
          </Typography>
          <Grid container spacing={4} sx={{ mt: 4 }}>
            <Grid item xs={12} md={4}>
              <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5 }}>
                <Paper sx={{ p: 4, textAlign: 'center', height: '100%' }}>
                  <FastfoodIcon color="primary" sx={{ fontSize: 48, mb: 2 }} />
                  <Typography variant="h6" gutterBottom>Menú Digital Atractivo</Typography>
                  <Typography variant="body2" color="text.secondary">Presenta tus platos de forma clara y profesional, accesible desde cualquier móvil al instante.</Typography>
                </Paper>
              </motion.div>
            </Grid>
            <Grid item xs={12} md={4}>
              <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: 0.2 }}>
                <Paper sx={{ p: 4, textAlign: 'center', height: '100%' }}>
                  <WhatsAppIcon color="primary" sx={{ fontSize: 48, mb: 2 }} />
                  <Typography variant="h6" gutterBottom>Pedidos por WhatsApp</Typography>
                  <Typography variant="body2" color="text.secondary">Tus clientes seleccionan, confirman y el pedido llega a tu móvil, formateado y listo para preparar.</Typography>
                </Paper>
              </motion.div>
            </Grid>
            <Grid item xs={12} md={4}>
              <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: 0.4 }}>
                <Paper sx={{ p: 4, textAlign: 'center', height: '100%' }}>
                  <EditNoteIcon color="primary" sx={{ fontSize: 48, mb: 2 }} />
                  <Typography variant="h6" gutterBottom>Fácil de Gestionar</Typography>
                  <Typography variant="body2" color="text.secondary">Actualiza tu menú del día, precios o platos disponibles en segundos desde tu panel de control privado.</Typography>
                </Paper>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default HomePage;