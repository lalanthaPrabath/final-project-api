import { Request, Response } from 'express';
import Notice from '../models/Notice';
import Category from '../models/Category';

export const getNotices = async (req: Request, res: Response) => {
  try {
    const { search, category, startDate, endDate } = req.query;
    const now = new Date();

    const query: any = {
      status: 'published',
      publishDate: { $lte: now },
      expiryDate: { $gte: now },
    };

    if (search) {
      query.$text = { $search: search as string };
    }

    if (category) {
      query.category = category;
    }

    if (startDate || endDate) {
      query.publishDate = {};
      if (startDate) query.publishDate.$gte = new Date(startDate as string);
      if (endDate) query.publishDate.$lte = new Date(endDate as string);
    }

    const notices = await Notice.find(query)
      .populate('category', 'name')
      .sort({ isPinned: -1, publishDate: -1 });

    res.json(notices);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getNoticeById = async (req: Request, res: Response) => {
  try {
    const notice = await Notice.findById(req.params.id).populate('category', 'name');
    if (!notice) return res.status(404).json({ message: 'Notice not found' });
    res.json(notice);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const createNotice = async (req: Request, res: Response) => {
  try {
    const notice = new Notice({
      ...req.body,
      createdBy: (req as any).user.id,
    });
    const savedNotice = await notice.save();
    res.status(201).json(savedNotice);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const updateNotice = async (req: Request, res: Response) => {
  try {
    const updatedNotice = await Notice.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedNotice) return res.status(404).json({ message: 'Notice not found' });
    res.json(updatedNotice);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const deleteNotice = async (req: Request, res: Response) => {
  try {
    const deletedNotice = await Notice.findByIdAndDelete(req.params.id);
    if (!deletedNotice) return res.status(404).json({ message: 'Notice not found' });
    res.json({ message: 'Notice deleted' });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};
