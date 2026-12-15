/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Menu } from '@hexabot-ai/types';

import { MenuType } from '../entities/menu.entity';
import { AnyMenuDto, MenuTreeDto } from '../types/menu-types';

const verifyMenu = (
  menu: AnyMenuDto<Menu> & {
    call_to_actions?: MenuTreeDto;
  },
) => {
  // first check if menu is an object
  if (typeof menu !== 'object') return false;
  // check essential menu fields
  if (typeof menu.title !== 'string') return false;
  if (menu.type === MenuType.postback && typeof menu.payload === 'string')
    return true;
  if (
    menu.type === MenuType.web_url &&
    typeof menu.url === 'string' &&
    new URL(menu.url)
  )
    return true;
  if (
    menu.type === MenuType.nested &&
    (menu.call_to_actions === undefined || Array.isArray(menu.call_to_actions))
  )
    return true;
};

export const verifyTree = (menuTree?: MenuTreeDto) => {
  if (!Array.isArray(menuTree)) return true;

  return !menuTree.some((v) => {
    const valid = verifyMenu(v);
    if (valid && v.type === MenuType.nested) {
      return !verifyTree(v.call_to_actions);
    }

    return !valid;
  });
};
