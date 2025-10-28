"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const dotenv = __importStar(require("dotenv"));
dotenv.config();
const typeorm_1 = require("typeorm");
const cause_entity_1 = require("../modules/causes/entities/cause.entity");
const volunteer_entity_1 = require("../modules/volunteers/entities/volunteer.entity");
const event_entity_1 = require("../modules/events/entities/event.entity");
const blog_entity_1 = require("../modules/blogs/entities/blog.entity");
const testimonial_entity_1 = require("../modules/testimonials/entities/testimonial.entity");
const contact_entity_1 = require("../modules/contact/entities/contact.entity");
const donation_entity_1 = require("../modules/donations/entities/donation.entity");
const media_entity_1 = require("../modules/media/entities/media.entity");
const user_entity_1 = require("../modules/auth/user.entity");
const bcrypt = __importStar(require("bcryptjs"));
const ds = new typeorm_1.DataSource({ type: 'postgres', url: process.env.DATABASE_URL, entities: [cause_entity_1.Cause, volunteer_entity_1.Volunteer, event_entity_1.Event, blog_entity_1.Blog, testimonial_entity_1.Testimonial, contact_entity_1.Contact, donation_entity_1.Donation, media_entity_1.Media, user_entity_1.User], synchronize: true });
async function run() {
    await ds.initialize();
    const userRepo = ds.getRepository(user_entity_1.User);
    if (await userRepo.count() === 0) {
        const email = process.env.ADMIN_EMAIL || 'admin@hungry4change.local';
        const name = process.env.ADMIN_NAME || 'Administrator';
        const password = process.env.ADMIN_PASSWORD || 'admin123';
        const passwordHash = await bcrypt.hash(password, 10);
        await userRepo.save(userRepo.create({ email, name, passwordHash }));
        console.log(`Seeded admin: ${email} / ${password}`);
    }
    console.log('Seed done.');
    await ds.destroy();
}
run().catch(e => { console.error(e); process.exit(1); });
