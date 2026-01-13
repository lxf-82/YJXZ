const express = require('express');
const router = express.Router();
const ProductCategory = require('../models/ProductCategory');
const authMiddleware = require('../middleware/auth');

// 获取分类列表
router.get('/', authMiddleware, async (req, res) => {
  try {
    const categories = await ProductCategory.find().exec();
    
    // 构建树形结构
    const mainCategories = categories.filter(cat => cat.level === 1).sort((a, b) => a.order - b.order);
    const subcategories = categories.filter(cat => cat.level === 2);
    
    const result = mainCategories.map(mainCat => {
      const mainCatSubs = subcategories
        .filter(sub => sub.parentId.toString() === mainCat._id.toString())
        .sort((a, b) => a.order - b.order);
      
      return {
        ...mainCat._doc,
        subcategories: mainCatSubs
      };
    });
    
    res.json(result);
  } catch (error) {
    console.error('获取分类列表失败:', error);
    res.status(500).json({ message: '获取分类列表失败' });
  }
});

// 添加分类
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { name, parentId, level, order = 0 } = req.body;
    
    // 验证参数
    if (!name || !level) {
      return res.status(400).json({ message: '分类名称和级别为必填项' });
    }
    
    if (level === 2 && !parentId) {
      return res.status(400).json({ message: '子分类必须指定父分类' });
    }
    
    // 创建分类
    const category = new ProductCategory({
      name,
      parentId: level === 2 ? parentId : null,
      level,
      order
    });
    
    await category.save();
    res.json(category);
  } catch (error) {
    console.error('添加分类失败:', error);
    res.status(500).json({ message: '添加分类失败' });
  }
});

// 更新分类
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { name, order } = req.body;
    
    const category = await ProductCategory.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: '分类不存在' });
    }
    
    // 更新分类信息
    if (name) category.name = name;
    if (order !== undefined) category.order = order;
    
    await category.save();
    res.json(category);
  } catch (error) {
    console.error('更新分类失败:', error);
    res.status(500).json({ message: '更新分类失败' });
  }
});

// 删除分类
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const category = await ProductCategory.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: '分类不存在' });
    }
    
    // 检查是否有子分类
    if (category.level === 1) {
      const subcategories = await ProductCategory.find({ parentId: category._id }).exec();
      if (subcategories.length > 0) {
        return res.status(400).json({ message: '该分类下有子分类，不能删除' });
      }
    }
    
    await category.remove();
    res.json({ message: '删除成功' });
  } catch (error) {
    console.error('删除分类失败:', error);
    res.status(500).json({ message: '删除分类失败' });
  }
});

module.exports = router;