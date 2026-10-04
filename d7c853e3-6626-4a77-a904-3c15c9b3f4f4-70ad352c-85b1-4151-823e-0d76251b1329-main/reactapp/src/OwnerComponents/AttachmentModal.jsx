import React from 'react';
 
const modalStyles = {
  overlay: {
    position: 'fixed',
    top: 0, left: 0,
    width: '100%', height: '100%',
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex', justifyContent: 'center', alignItems: 'center',
    zIndex: 1000
  },
  content: {
    backgroundColor: '#fff',
    padding: '20px',
    borderRadius: '8px',
    maxWidth: '80%',
    maxHeight: '80%',
    overflow: 'auto',
    textAlign: 'center'
  },
  image: {
    maxWidth: '100%',
    maxHeight: '60vh'
  }
};
 
function AttachmentModal({ imageUrl, onClose }) {
  return (
    <div style={modalStyles.overlay}>
      <div style={modalStyles.content}>
        <h3>Attachment Preview</h3>
        <img src={imageUrl} alt="Livestock Attachment" style={modalStyles.image} />
        <br />
        <button style={{backgroundColor:"#2e7d32", color:"white", border:"none", padding:"6px" }} onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
 
export default AttachmentModal;