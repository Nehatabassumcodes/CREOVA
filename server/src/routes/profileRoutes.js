import { Router } from 'express';
import { requireAuth } from '../middleware/authMiddleware.js';
import { verifyCsrf } from '../middleware/csrfMiddleware.js';
import { validateBody } from '../middleware/validate.js';
import {
  profileCreateSchema,
  profileDraftSchema,
  profileUpdateSchema,
} from '../utils/validation.js';
import {
  getPublicProfileBySlug,
  explorePublicProfiles,
  getDashboardStats,
  createProfile,
  getMyProfiles,
  getProfileById,
  updateProfile,
  deleteProfile,
  saveDraft,
  generateProfileHtmlEndpoint,
} from '../controllers/profileController.js';
import {
  exportProfileQr,
  exportProfilePdf,
  exportProfileHtmlFile,
  exportProfileCssFile,
} from '../controllers/exportController.js';

const router = Router();

// Public endpoints (no auth required)
router.get('/explore', explorePublicProfiles);
router.get('/public/:slug', getPublicProfileBySlug);

// Protected routes below require valid HttpOnly JWT session
router.use(requireAuth);

router.get('/stats', getDashboardStats);
router.get('/me', getMyProfiles);
router.get('/:id', getProfileById);
router.get('/:id/html', generateProfileHtmlEndpoint);
router.get('/:id/qr', exportProfileQr);
router.get('/:id/pdf', exportProfilePdf);
router.get('/:id/export/html', exportProfileHtmlFile);
router.get('/:id/export/css', exportProfileCssFile);

router.post('/', verifyCsrf, validateBody(profileCreateSchema), createProfile);
router.post('/draft', verifyCsrf, validateBody(profileDraftSchema), saveDraft);
router.put('/:id', verifyCsrf, validateBody(profileUpdateSchema), updateProfile);
router.delete('/:id', verifyCsrf, deleteProfile);

export default router;
