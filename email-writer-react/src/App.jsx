import { useState } from 'react'
import axios from 'axios'
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
} from '@mui/material'
import './App.css'
function App() {
  const [emailContent, setEmailContent] = useState('')
  const [tone, setTone] = useState('professional')
  const [generatedReply, setGeneratedReply] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const generateReply = async () => {
    if (!emailContent.trim()) {
      setError('Please enter the original email content.')
      return
    }
    setLoading(true)
    setError('')
    setGeneratedReply('')
    try {
      const response = await axios.post(
        'https://smart-email-reply-backend.onrender.com/api/email/generate',
        {
          emailContent,
          tone,
        },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      )
      setGeneratedReply(
        typeof response.data === 'string'
          ? response.data
          : JSON.stringify(response.data, null, 2)
      )
    } catch (err) {
      console.error('Error generating reply:', err)
      setError(
        err.response?.data?.message ||
        'Failed to generate reply. Check whether the backend is running.'
      )
    } finally {
      setLoading(false)
    }
  }
  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Smart Email Reply Generator
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Generate professional email replies using AI.
        </Typography>
        <Box sx={{ mb: 3 }}>
          <TextField
            fullWidth
            multiline
            rows={7}
            variant="outlined"
            label="Original Email Content"
            placeholder="Paste the email you received..."
            value={emailContent}
            onChange={(e) => setEmailContent(e.target.value)}
          />
        </Box>
        <FormControl fullWidth sx={{ mb: 3 }}>
          <InputLabel id="tone-label">Choose Tone</InputLabel>
          <Select
            labelId="tone-label"
            value={tone}
            label="Choose Tone"
            onChange={(e) => setTone(e.target.value)}
          >
            <MenuItem value="professional">Professional</MenuItem>
            <MenuItem value="friendly">Friendly</MenuItem>
            <MenuItem value="casual">Casual</MenuItem>
          </Select>
        </FormControl>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        <Button
          fullWidth
          variant="contained"
          size="large"
          onClick={generateReply}
          disabled={loading}
        >
          {loading ? (
            <>
              <CircularProgress size={22} color="inherit" sx={{ mr: 1 }} />
              Generating...
            </>
          ) : (
            'Generate Reply'
          )}
        </Button>
        {generatedReply && (
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6" gutterBottom>
              Generated Email Reply
            </Typography>
            <TextField
              fullWidth
              multiline
              minRows={6}
              value={generatedReply}
              slotProps={{
                input: {
                  readOnly: true,
                },
              }}
            />
            <Button
              sx={{ mt: 2 }}
              variant="outlined"
              onClick={() => navigator.clipboard.writeText(generatedReply)}
            >
              Copy Reply
            </Button>
          </Box>
        )}
      </Paper>
    </Container>
  )
}
export default App
