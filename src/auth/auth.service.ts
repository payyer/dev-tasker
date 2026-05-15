import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import { UserService } from 'src/user/user.service';


@Injectable()
export class AuthService {
    constructor(
        private userService: UserService,
        private jwtService: JwtService
    ) { }
    async register(registerDto: RegisterDto) {
        if (await this.userService.findOneByEmailOrUsername(registerDto.email, registerDto.username)) {
            throw new ConflictException('User already exists');
        }

        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(registerDto.password, saltRounds);
        const savedUser = await this.userService.create({
            ...registerDto,
            password: hashedPassword
        });
        const { password, ...result } = savedUser;
        return result;
    }

    async login(loginDto: LoginDto) {
        const user = await this.userService.findOneByEmailOrUsername(loginDto.email, '');
        if (!user) {
            throw new UnauthorizedException('Invalid email or password');
        }
        const isValidPassword = await bcrypt.compare(loginDto.password, user.password);
        if (!isValidPassword) {
            throw new UnauthorizedException('Invalid email or password');
        }
        const payload = { username: user.username, sub: user.id };
        return {
            access_token: this.jwtService.sign(payload)
        }
    }
}
