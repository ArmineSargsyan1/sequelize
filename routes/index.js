import { Router } from 'express';



const router = Router();


router.get('/', (req, res) => {
  res.redirect('/users/views/profile');
});


export default router;
