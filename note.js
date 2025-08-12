import express from 'express';
import Note from '../models/Note.js'
import middleware from '../middleware/middleware.js';

const router = express.Router()

router.post('/add',middleware, async (req, res) => {
       try{
            const {title, description} = req.body;
            
            const newNote = new Note({
                title,
                description,
                userId: req.user.id
            })
    
            await newNote.save()
    
            return res.status(200).json({success: true, message: "Note Created Successfully"})
        } catch (error) {
      console.error(error);
      return res.status(500).json({ success: false, message: "Error in Adding Note" });
    }
})

router.get('/', middleware, async (req, res) => {
    try {
        const notes = await Note.find({ userId: req.user.id }); // fetch only current user's notes
        return res.status(200).json({ success: true, notes });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: "Can't retrieve notes" });
    }
});
export default router;