import { Controller, Post, Body, UsePipes, Get, UseGuards, Request, Res } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { ZodValidationPipe } from '../common/zod-validation.pipe';
import { 
  RegisterRequestSchema, 
  LoginRequestSchema, 
  RefreshTokenRequestSchema,
  type RegisterRequestDto,
  type LoginRequestDto,
  type RefreshTokenRequestDto
} from '@fluentform/api-contracts/dist/v1/auth.schema';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @UsePipes(new ZodValidationPipe(RegisterRequestSchema))
  async register(@Body() body: RegisterRequestDto) {
    const tokens = await this.authService.register(body);
    return { success: true, data: tokens };
  }

  @Post('login')
  @UsePipes(new ZodValidationPipe(LoginRequestSchema))
  async login(@Body() body: LoginRequestDto) {
    const tokens = await this.authService.login(body);
    return { success: true, data: tokens };
  }

  @Post('refresh')
  @UsePipes(new ZodValidationPipe(RefreshTokenRequestSchema))
  async refresh(@Body() body: RefreshTokenRequestDto) {
    const tokens = await this.authService.refresh(body.refreshToken);
    return { success: true, data: tokens };
  }

  @Get('me')
  @UseGuards(AuthGuard('jwt'))
  getProfile(@Request() req: any) {
    return { success: true, data: req.user };
  }

  // Google OAuth Routes
  @Get('google')
  @UseGuards(AuthGuard('google'))
  async googleAuth() {
    // Initiates Google OAuth flow
  }

  @Get('google/callback')
  @UseGuards(AuthGuard('google'))
  async googleAuthRedirect(@Request() req: any, @Res() res: any) {
    const tokens = await this.authService.googleLogin(req.user);
    // In a real app, redirect to frontend with tokens in URL or cookie
    res.json({ success: true, data: tokens });
  }
}
