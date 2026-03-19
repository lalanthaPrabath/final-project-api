import { Request, Response } from 'express';
import Notice from '../models/Notice';
import Category from '../models/Category';
import { Parser } from 'json2csv';

export const getDashboardStats = async (req: Request, res: Response) => {
  try {
    const totalNotices = await Notice.countDocuments();
    const activeNotices = await Notice.countDocuments({
      status: 'published',
      expiryDate: { $gte: new Date() },
      publishDate: { $lte: new Date() },
    });
    const pinnedNotices = await Notice.countDocuments({ isPinned: true });
    const totalCategories = await Category.countDocuments();

    res.json({
      totalNotices,
      activeNotices,
      pinnedNotices,
      totalCategories,
    });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const exportNoticesToCSV = async (req: Request, res: Response) => {
  try {
    const notices = await Notice.find().populate('category', 'name').lean();
    
    const fields = [
      { label: 'Title', value: 'title' },
      { label: 'Content', value: 'content' },
      { label: 'Category', value: 'category.name' },
      { label: 'Pinned', value: 'isPinned' },
      { label: 'Published Date', value: 'publishDate' },
      { label: 'Expiry Date', value: 'expiryDate' },
      { label: 'Status', value: 'status' },
      { label: 'Created At', value: 'createdAt' }
    ];

    const json2csvParser = new Parser({ fields });
    const csv = json2csvParser.parse(notices);

    res.header('Content-Type', 'text/csv');
    res.attachment('notices.csv');
    res.send(csv);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};
