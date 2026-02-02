import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Samples.css'

// Import all images from the samples folder
// In Vite, files in public folder are served from root
// For dynamic loading, we'll use a different approach
function Samples() {
  // Since import.meta.glob doesn't work well with public folder in Vite,
  // we'll use a manual list. You can update this array with your image filenames.
  // Place your images in public/samples/ folder and add their names here.
  const [images, setImages] = useState([])
  
  useEffect(() => {
    // List of image filenames from public/samples folder
    const imageFilenames = [
      'Picture1.png',
      'Picture2.png',
      'Picture3.png',
      'Picture4.png',
      'Picture5.png',
      'Picture6.png',
      'Picture7.png',
      'Picture8.png',
      'Picture9.png',
      'Picture10.png',
      'Picture11.png',
      'Picture12.png',
      'Picture13.png',
      'Picture14.png',
      'Picture15.png'
    ]
    
    // Convert filenames to full paths (Vite serves public folder from root)
    setImages(imageFilenames.map(filename => `/samples/${filename}`))
  }, [])

  return (
    <div className="samples-page">
      <div className="samples-header">
        <Link to="/" className="back-button">
          ← Back to Portfolio
        </Link>
        <h1>Social Media Samples</h1>
        <p>Here are samples of social media posts I've created</p>
      </div>
      
      {images.length === 0 ? (
        <div className="no-images">
          <p>No images found. Please add your sample images to the <code>public/samples/</code> folder.</p>
          <p className="help-text">Supported formats: JPG, JPEG, PNG, GIF, WEBP</p>
        </div>
      ) : (
        <div className="samples-gallery">
          {images.map((imagePath, index) => (
            <div key={index} className="sample-item">
              <img 
                src={imagePath} 
                alt={`Sample ${index + 1}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Samples

