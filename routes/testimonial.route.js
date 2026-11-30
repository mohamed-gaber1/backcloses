const express = require("express");
const router = express.Router();

const authentication = require("../middlewares/authentication.middleware");
const optionalAuthentication = require("../middlewares/optionalAuthentication.middleware");

const testimonialController = require("../controllers/testimonial.controller");

const {
    createTestimonialValidation
} = require("../validation/testimonial.validation");


router.post(
    "/",
    createTestimonialValidation,
    testimonialController.createTestimonial
);


router.get(
    "/",
    optionalAuthentication,
    testimonialController.getTestimonials
);


router.patch(
    "/:testimonialId/approve",
    authentication,
    testimonialController.approveTestimonial
);


router.patch(
    "/:testimonialId/reject",
    authentication,
    testimonialController.rejectTestimonial
);


router.delete(
    "/:testimonialId",
    authentication,
    testimonialController.deleteTestimonial
);

module.exports = router;
