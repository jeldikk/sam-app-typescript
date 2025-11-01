import mongoose from 'mongoose';
import { IProfileType } from '../types';

export interface ProfileDocumentType extends IProfileType, mongoose.Document {}

const profileSchema = new mongoose.Schema<ProfileDocumentType>(
    {
        name: { type: String, required: true },
        title: { type: String, required: true },
        role: { type: String, required: true },
        status: { type: String, required: true },
        thumbnail: { type: String, required: true },
        bio: { type: String, required: true },
        skills: { type: [String], required: true },
        experience: { type: String, required: true },
        location: { type: String, required: true },
    },
    {
        collection: 'profiles',
    },
);

export const Profile = mongoose.model<ProfileDocumentType>('Profile', profileSchema);
