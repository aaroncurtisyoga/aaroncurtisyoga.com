"use server";

import prisma from "@/app/_lib/prisma";
import { requireAdmin } from "@/app/_lib/auth";
import { CreateCategoryParams } from "@/app/_lib/types";
import { handleError } from "@/app/_lib/utils";
import { serialize } from "@/app/_lib/utils/serialize";

export const createCategory = async ({
  categoryName,
}: CreateCategoryParams) => {
  try {
    await requireAdmin();
    const newCategory = await prisma.category.create({
      data: {
        name: categoryName,
      },
    });
    return {
      status: true,
      newCategory: serialize(newCategory),
    };
  } catch (error) {
    return handleError(error);
  }
};

export const deleteCategory = async (categoryId: string) => {
  try {
    await requireAdmin();
    // The join rows cascade, so deleting a category that's still in use would
    // quietly strip it from those events and could leave one with none.
    const inUse = await prisma.event.count({
      where: { categories: { some: { id: categoryId } } },
    });
    if (inUse > 0) {
      throw new Error(
        `This category is still on ${inUse} event${inUse === 1 ? "" : "s"}. Move them to another category first.`,
      );
    }
    const deletedCategory = await prisma.category.delete({
      where: {
        id: categoryId,
      },
    });
    return { status: true, deletedCategory: serialize(deletedCategory) };
  } catch (error) {
    return handleError(error);
  }
};

export const getAllCategories = async () => {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { name: "asc" },
    });
    return serialize(categories);
  } catch (error) {
    handleError(error);
    return [];
  }
};
