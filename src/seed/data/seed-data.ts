import * as bcrypt from 'bcrypt';

interface SeedAdmin {
    email:    string;
    fullName: string;
    password: string;
    roles:    string[];
}

export const initialAdmin: SeedAdmin = {
    email:    'admin@test.com',
    fullName: 'Admin Test',
    password: bcrypt.hashSync( 'Abc123', 10 ),
    roles:    ['admin'],
};
