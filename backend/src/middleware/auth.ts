import { FastifyRequest, FastifyReply } from 'fastify';
import { JWTPayload } from '../utils/jwt.js';

declare module 'fastify' {
  interface FastifyRequest {
    authenticatedUser?: JWTPayload;
  }
}

export const authenticate = async (request: FastifyRequest, reply: FastifyReply) => {
  try {
    const payload = await request.jwtVerify() as JWTPayload;
    request.authenticatedUser = payload;
  } catch (error) {
    reply.status(401).send({
      error: 'Unauthorized',
      message: 'Invalid or missing authentication token',
    });
  }
};

export const optionalAuth = async (request: FastifyRequest, reply: FastifyReply) => {
  try {
    const payload = await request.jwtVerify() as JWTPayload;
    request.authenticatedUser = payload;
  } catch (error) {
    // Don't throw error for optional auth, just continue without user
    request.authenticatedUser = undefined;
  }
};
