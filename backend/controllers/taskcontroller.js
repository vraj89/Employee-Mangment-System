const Task = require('../models/task');
const User = require('../models/user');

exports.getTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate('assignedTo', 'name email role');
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    if (req.user.role !== 'admin' && task.assignedTo._id.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'You can only view your own assigned tasks' });
    }
    res.status(200).json({ success: true, task });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAllTasks = async (req, res) => {
  try {
    const query = req.user?.role === 'employee' ? { assignedTo: req.user.id } : {};
    const tasks = await Task.find(query).populate('assignedTo', 'name email role');

    res.status(200).json({ success: true, count: tasks.length, tasks });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createTask = async (req, res) => {
  try {
    if (req.user?.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Admins only' });
    }

    const { title, description, assignedTo, status } = req.body;
    if (!title || !assignedTo) {
      return res.status(400).json({ success: false, message: 'Title and assigned employee are required' });
    }

    const employee = await User.findById(assignedTo);
    if (!employee || employee.role !== 'employee') {
      return res.status(400).json({ success: false, message: 'Please assign the task to a valid employee' });
    }

    const task = await Task.create({ title, description, assignedTo, status: status || 'pending' });
    const populatedTask = await task.populate('assignedTo', 'name email role');

    res.status(201).json({ success: true, task: populatedTask });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    if (req.user?.role === 'admin') {
      const allowedUpdates = {};
      ['title', 'description', 'status', 'assignedTo'].forEach((field) => {
        if (req.body[field] !== undefined) allowedUpdates[field] = req.body[field];
      });
      if (allowedUpdates.assignedTo) {
        const employee = await User.findById(allowedUpdates.assignedTo);
        if (!employee || employee.role !== 'employee') {
          return res.status(400).json({ success: false, message: 'Please assign the task to a valid employee' });
        }
      }
      const updatedTask = await Task.findByIdAndUpdate(req.params.id, allowedUpdates, {
        new: true,
        runValidators: true
      }).populate('assignedTo', 'name email role');

      return res.status(200).json({ success: true, task: updatedTask });
    }

    if (task.assignedTo.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'You can only update your own assigned task' });
    }

    const allowedUpdates = {};
    if (typeof req.body.status === 'string') allowedUpdates.status = req.body.status;
    if (typeof req.body.description === 'string') allowedUpdates.description = req.body.description;

    const updatedTask = await Task.findByIdAndUpdate(req.params.id, allowedUpdates, {
      new: true,
      runValidators: true
    }).populate('assignedTo', 'name email role');

    res.status(200).json({ success: true, task: updatedTask });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    if (req.user?.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Admins only' });
    }

    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    res.status(200).json({ success: true, message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
