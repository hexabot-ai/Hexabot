/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import type { User } from '@hexabot-ai/types';
import { DataSource } from 'typeorm';

import { UserCreateDto } from '@/user/dto/user.dto';
import { RoleOrmEntity } from '@/user/entities/role.entity';
import { UserOrmEntity } from '@/user/entities/user.entity';
import { hash } from '@/user/utilities/bcryptjs';

import { getFixturesWithDefaultValues } from '../defaultValues';
import { TFixturesDefaultValues } from '../types';

import { installRoleFixturesTypeOrm, roleFixtureIds } from './role';

export const users: UserCreateDto[] = [
  {
    username: 'admin',
    firstName: 'admin',
    lastName: 'admin',
    email: 'admin@admin.admin',
    password: 'adminadmin',
    roles: [roleFixtureIds.admin, roleFixtureIds.manager],
    avatar: null,
  },
];

export const userDefaultValues: TFixturesDefaultValues<User> = {
  state: true,
  language: 'en',
  timezone: 1,
  sendEmail: false,
  resetCount: 0,
  assignedAt: null,
  channel: {
    data: null as any,
    name: null as any,
  },
  country: null,
  foreignId: null as any,
  gender: null,
  lastvisit: null,
  locale: null,
  retainedFrom: null,
  labels: [],
  assignedTo: null,
};

export const getUserFixtures = (users: UserCreateDto[]) =>
  getFixturesWithDefaultValues<User, UserCreateDto>({
    fixtures: users,
    defaultValues: userDefaultValues,
  });

export const userFixtures = getUserFixtures(users);

export const userFixtureIds = {
  admin: '66666666-6666-6666-6666-666666666666',
} as const;

export const installUserFixturesTypeOrm = async (dataSource: DataSource) => {
  const roleRepository = dataSource.getRepository(RoleOrmEntity);
  const userRepository = dataSource.getRepository(UserOrmEntity);

  if ((await roleRepository.count()) === 0) {
    await installRoleFixturesTypeOrm(dataSource);
  }

  if (await userRepository.count()) {
    return await userRepository.find({ relations: ['roles'] });
  }

  const entities = users.map((user, index) =>
    userRepository.create({
      id:
        userFixtureIds[user.username as keyof typeof userFixtureIds] ??
        (index === 0 ? userFixtureIds.admin : undefined),
      ...user,
      password: hash(user.password),
      roles: user.roles.map((roleId) => ({ id: roleId })),
      avatar: user.avatar ? { id: user.avatar } : undefined,
    }),
  );

  return await userRepository.save(entities);
};
