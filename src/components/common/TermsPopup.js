import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Divider, Typography } from '@mui/material';
import React from 'react'
import { Link } from 'react-router-dom';

function TermsPopup({ open, agreeFun, disagreFun }) {
  return (
    <div>
      <Dialog
        disableEscapeKeyDown
        open={open}
        maxWidth={'sm'}
        fullWidth
      >
        <DialogTitle className="capitalize fw-bold">DISCLAIMER AND RECOMMENDATION</DialogTitle>
        <Divider style={{ borderColor: "black" }} />
        <DialogContent>
          <h3>We solely rely on membership fees to continue creating content, therefore: Sharing your user password with others is "HARAM/FORBIDDEN"</h3>
          <Typography variant="body1" sx={{ mb: 1.5 }}><b>Welcome to Muslimwisdom Platform</b></Typography>
          <Typography variant="body2" sx={{ mb: 1.5 }}>You are about to enter a space enriched with diverse Islamic perspectives, drawn from various schools of thought, opinions, and understandings. Our mission is to showcase a wide array of intellectual discussions. For every piece of content, whether video, audio, or article, we ensure the original sources are clearly cited. furthermore, The views and opinions expressed and shared here are those of the authors and do not necessarily reflect the official policy or position of <Link to="http://muslimwisdom.net/">www.muslimwisdom.net</Link></Typography>

          <Typography variant="body1" sx={{ mb: 1.5 }}><b>Guidance for Engagement:</b></Typography>
          <Typography variant="body2" sx={{ mb: 1.5 }}>As you navigate through new paradigms, principles, ideas, or beliefs, we urge you to proceed with thoughtful consideration:</Typography>
          <ol>
            <li>Seek Critiques: Explore critiques of any new paradigm you encounter.</li>
            <li>Quranic Alignment: Compare the concepts with Quranic verses to ensure compliance.</li>
            <li>Hadith and Tradition: Verify its alignment with Hadith and traditional Islamic teachings.</li>
            <li>Expert Consultation: Discuss the concept with knowledgeable individuals who may disagree and understand their objections.</li>
            <li>Comprehensive Analysis: Reflect on all viewpoints and critically analyze and compare them.</li>
            <li>Ethical Consideration: Present your findings to your conscience to assess ethical alignment.</li>
            <li>Logical Evaluation: Apply your wisdom to evaluate the reasonableness and logic.</li>
            <li>Engage in Debate: If deemed ethical, logical, and reasonable, engage in discussions with at least three dissenters.</li>
            <li>Reject Unethical Views: Should it fail to meet ethical or rational standards, do not accept it.</li>
          </ol>

          <Typography variant="body1" sx={{ mb: 1.5 }}><b>Feedback and Critique:</b></Typography>
          <Typography variant="body2" sx={{ mb: 1.5 }}>Should you have any critique for any of our content, you are welcome to submit your critique as an article. Our editorial board, valuing logical arguments and diverse viewpoints, is committed to publishing suitable critiques under the author's name, fostering an environment of open intellectual exchange.</Typography>

          <Typography variant="body1" sx={{ mb: 1.5 }}><b>Resources for Informed Decisions:</b></Typography>
          <Typography variant="body2" sx={{ mb: 1.5 }}>To aid your research, we've included AI-assisted tools on our "Wisdomchat" page. This feature allows for exploration across books in 80 languages using your preferred language, ensuring an informed and well-researched stance.</Typography>

          <Typography variant="body1" sx={{ mb: 1.5 }}><b>Disclaimer:</b></Typography>
          <Typography variant="body2" sx={{ mb: 1.5 }}>While we encourage thorough investigation and reflection, the responsibility for any conclusions drawn rests with you. We do not bear religious liability for potential harm.</Typography>

          <Typography variant="body1" sx={{ mb: 1.5 }}><b>Acknowledgment:</b></Typography>
          <Typography variant="body2" sx={{ mb: 1.5 }}>By clicking OK, you acknowledge understanding of the above guidance and agree to approach the content with an open, yet discerning, mind.</Typography>
        </DialogContent>
        <DialogActions>
          <Button variant="outlined" className="capitalize" onClick={disagreFun}>Close</Button>
          <Button variant="outlined" className="capitalize" onClick={agreeFun}>i understand</Button>
        </DialogActions>
      </Dialog>
    </div>
  )
}

export default TermsPopup;