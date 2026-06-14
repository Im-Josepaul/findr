import { NotFoundException } from '@nestjs/common';
import { UsersService } from './users.service';

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(() => {
    service = new UsersService();
  });

  it('creates and stores a user', () => {
    const created = service.create({ name: 'Ada', email: 'ada@example.com' });

    expect(created).toEqual({
      id: 1,
      name: 'Ada',
      email: 'ada@example.com',
    });
  });

  it('returns all stored users', () => {
    service.create({ name: 'Ada', email: 'ada@example.com' });
    service.create({ name: 'Grace', email: 'grace@example.com' });

    expect(service.findAll()).toHaveLength(2);
  });

  it('throws when a user does not exist', () => {
    expect(() => service.findOne(999)).toThrow(NotFoundException);
  });
});
