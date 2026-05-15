import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from './task.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TaskService {
    constructor(
        @InjectRepository(Task)
        private taskRepository: Repository<Task>
    ) { }
    async findAll() {
        return await this.taskRepository.find();
    }

    async createTask(createTaskDto: CreateTaskDto) {
        const newTask = this.taskRepository.create(createTaskDto)
        return await this.taskRepository.save(newTask)
    }
}
