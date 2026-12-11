import conf from "../conf/conf";
import { Client, ID, Databases, Storage, Query, Permission, Role } from "appwrite";

export class Service {
    client = new Client();
    databases;
    bucket;
    constructor() {
        this.client.setEndpoint(conf.appwriteUrl).setProject(conf.appwriteProjectId);
        this.databases = new Databases(this.client);
        this.bucket = new Storage(this.client);
    }
    async createPost({ title, slug, content, featuredImage, status, userId }) {
        try {
            const permissions = userId ? [
                Permission.read(status === "active" ? Role.any() : Role.user(userId)),
                Permission.update(Role.user(userId)),
                Permission.delete(Role.user(userId)),
            ] : undefined;

            return await this.databases.createDocument(conf.appwriteDatabaseId, conf.appwriteCollectionId,
                slug, { title, content, featuredImage, status, userId }, permissions);
        } catch (error) {
            console.error("appwrite service :: createPost :: error", error);
        }
    }
    async updatePost(slug, { title, content, featuredImage, status }, userId) {
        try {
            const permissions = userId ? [
                Permission.read(status === "active" ? Role.any() : Role.user(userId)),
                Permission.update(Role.user(userId)),
                Permission.delete(Role.user(userId)),
            ] : undefined;

            return await this.databases.updateDocument(conf.appwriteDatabaseId, conf.appwriteCollectionId,
                slug, { title, content, featuredImage, status }, permissions)
        } catch (error) {
            console.error("appwrite service :: updatePost :: error", error);
        }
    }
    async deletePost(slug) {
        try {
            await this.databases.deleteDocument(conf.appwriteDatabaseId, conf.appwriteCollectionId, slug);
            return true;
        } catch (error) {
            console.error("appwrite service :: deletePost :: error", error);
            return false;
        }
    }
    async getPost(slug) {
        try {
            return await this.databases.getDocument(conf.appwriteDatabaseId, conf.appwriteCollectionId, slug);
        } catch (error) {
            console.error("appwrite service :: getPost :: error", error);
            return false;
        }
    }
    async getAllPosts(queries = [Query.equal("status", "active")]) {
        try {
            return await this.databases.listDocuments(conf.appwriteDatabaseId, conf.appwriteCollectionId, queries)
        } catch (error) {
            console.error("appwrite service :: getAllPosts :: error", error);
            return false;
        }
    }
    async uploadFile(file) {
        try {
            return await this.bucket.createFile(conf.appwriteBucketId, ID.unique(), file);
        } catch (error) {
            console.error("appwrite service :: uploadFile :: error", error);
            return false;
        }
    }
    async uploadPfp(file, userId) {
        try {
            return await this.bucket.createFile(conf.appwriteProfileBucketId, userId, file);
        } catch (error) {
            console.error("appwrite service :: uploadPfp :: error", error);
            return false;
        }
    };
    async deleteFile(fileId) {
        try {
            await this.bucket.deleteFile(conf.appwriteBucketId, fileId);
            return true;
        } catch (error) {
            console.error("appwrite service :: deleteFile :: error", error);
            return false;
        }
    }
    async deletePfp(fileId) {
        try {
            await this.bucket.deleteFile(conf.appwriteProfileBucketId, fileId);
            return true;
        } catch (error) {
            console.error("appwrite service :: deletePfp :: error", error);
            return false;
        }
    }
    getFilePreview(fileId) {
        return this.bucket.getFileView(conf.appwriteBucketId, fileId);
    }
    getProfilePreview(fileId) {
        return this.bucket.getFileView(conf.appwriteProfileBucketId, fileId);
    }
    async checkPfp(fileId) {
        try {
            return this.bucket.getFile(conf.appwriteProfileBucketId, fileId);
        } catch (err) {
            console.error("appwrite service :: checkPfp :: error", err);
        }
    }
};

const service = new Service();
export default service;
