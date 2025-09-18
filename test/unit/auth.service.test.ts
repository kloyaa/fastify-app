import { authService } from '../../src/services/auth.service';
import { User } from '../../src/models/user.model';
import { tokenService } from '../../src/services/token.service';
import * as hashUtils from '../../src/utils/hash';

jest.mock('../../src/models/user.model');
jest.mock('../../src/services/token.service');
jest.mock('../../src/utils/hash');

describe('AuthService', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('register', () => {
        it('should register a new user successfully', async () => {
            const mockUser = {
                _id: '123',
                email: 'test@example.com',
                name: 'Test User',
                role: 'basic',
            };

            (User.findOne as jest.Mock).mockResolvedValue(null);
            (User.create as jest.Mock).mockResolvedValue(mockUser);
            (hashUtils.hashPassword as jest.Mock).mockResolvedValue('hashedPassword');
            (tokenService.generateAccessToken as jest.Mock).mockReturnValue('accessToken');
            (tokenService.generateRefreshToken as jest.Mock).mockReturnValue('refreshToken');
            (tokenService.saveRefreshToken as jest.Mock).mockResolvedValue(undefined);

            const result = await authService.register({
                email: 'test@example.com',
                password: 'password123',
                name: 'Test User',
            });

            expect(result).toHaveProperty('user');
            expect(result).toHaveProperty('tokens');
            expect(result.tokens.accessToken).toBe('accessToken');
            expect(result.tokens.refreshToken).toBe('refreshToken');
        });

        it('should throw error if user already exists', async () => {
            (User.findOne as jest.Mock).mockResolvedValue({ email: 'test@example.com' });

            await expect(
                authService.register({
                    email: 'test@example.com',
                    password: 'password123',
                    name: 'Test User',
                })
            ).rejects.toThrow('User already exists');
        });
    });
});