import { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import { AuthService } from '../services/authService.js';
import { generateTokenPayload } from '../utils/jwt.js';
import { authenticate } from '../middleware/auth.js';
import {
  registerSchema,
  loginSchema,
  updateProfileSchema,
  changePasswordSchema,
  RegisterInput,
  LoginInput,
  UpdateProfileInput,
  ChangePasswordInput,
} from '../schemas/auth.js';

const authService = new AuthService();

export default async function authRoutes(fastify: FastifyInstance) {
  // Register
  fastify.post<{ Body: RegisterInput }>('/register', async (request: FastifyRequest<{ Body: RegisterInput }>, reply: FastifyReply) => {
    try {
      // Validate request body with Zod
      const validatedBody = registerSchema.parse(request.body);
      const user = await authService.register(validatedBody);
      const tokenPayload = generateTokenPayload(user);
      const token = fastify.jwt.sign(tokenPayload);

      reply.status(201).send({
        message: 'Registration successful',
        user,
        token,
      });
    } catch (error: any) {
      if (error.name === 'ZodError') {
        reply.status(400).send({
          error: 'Validation failed',
          message: error.errors?.[0]?.message || 'Invalid input data',
        });
      } else {
        reply.status(400).send({
          error: 'Registration failed',
          message: error.message,
        });
      }
    }
  });

  // Login
  fastify.post<{ Body: LoginInput }>('/login', async (request: FastifyRequest<{ Body: LoginInput }>, reply: FastifyReply) => {
    try {
      // Validate request body with Zod
      const validatedBody = loginSchema.parse(request.body);
      const user = await authService.login(validatedBody);
      const tokenPayload = generateTokenPayload(user);
      const token = fastify.jwt.sign(tokenPayload);

      reply.send({
        message: 'Login successful',
        user,
        token,
      });
    } catch (error: any) {
      if (error.name === 'ZodError') {
        reply.status(400).send({
          error: 'Validation failed',
          message: error.errors?.[0]?.message || 'Invalid input data',
        });
      } else {
        reply.status(401).send({
          error: 'Login failed',
          message: error.message,
        });
      }
    }
  });

  // Get current user profile
  fastify.get('/me', {
    preHandler: [authenticate],
  }, async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const user = await authService.getUserById(request.authenticatedUser!.userId);
      reply.send({ user });
    } catch (error: any) {
      reply.status(404).send({
        error: 'User not found',
        message: error.message,
      });
    }
  });

  // Update profile
  fastify.put<{ Body: UpdateProfileInput }>('/profile', {
    preHandler: [authenticate],
  }, async (request: FastifyRequest<{ Body: UpdateProfileInput }>, reply: FastifyReply) => {
    try {
      // Validate request body with Zod
      const validatedBody = updateProfileSchema.parse(request.body);
      const user = await authService.updateProfile(request.authenticatedUser!.userId, validatedBody);
      reply.send({
        message: 'Profile updated successfully',
        user,
      });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Profile update failed',
        message: error.message,
      });
    }
  });

  // Change password
  fastify.put<{ Body: ChangePasswordInput }>('/password', {
    preHandler: [authenticate],
  }, async (request: FastifyRequest<{ Body: ChangePasswordInput }>, reply: FastifyReply) => {
    try {
      // Validate request body with Zod
      const validatedBody = changePasswordSchema.parse(request.body);
      await authService.changePassword(
        request.authenticatedUser!.userId,
        validatedBody.currentPassword,
        validatedBody.newPassword
      );

      reply.send({
        message: 'Password changed successfully',
      });
    } catch (error: any) {
      reply.status(400).send({
        error: 'Password change failed',
        message: error.message,
      });
    }
  });

  // Logout (client-side token removal)
  fastify.post('/logout', {
    preHandler: [authenticate],
  }, async (request: FastifyRequest, reply: FastifyReply) => {
    reply.send({
      message: 'Logout successful',
    });
  });
}
