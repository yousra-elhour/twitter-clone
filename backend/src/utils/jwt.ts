import { FastifyRequest } from 'fastify';

export interface JWTPayload {
  userId: string;
  email: string;
  username: string;
}

export const generateTokenPayload = (user: {
  id: string;
  email: string;
  username: string;
}): JWTPayload => {
  return {
    userId: user.id,
    email: user.email,
    username: user.username,
  };
};

export const getUserFromToken = (request: FastifyRequest): JWTPayload => {
  return request.user as JWTPayload;
};
