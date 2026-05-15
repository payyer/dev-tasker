import { BadRequestException, Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { TaskService } from './task.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { AuthGuard } from '@nestjs/passport';

@UseGuards(AuthGuard('jwt'))
@Controller('task')
export class TaskController {
    constructor(
        private taskService: TaskService
    ) { }
    @Get()
    getTask() {
        return this.taskService.findAll()
    }
    @Post()
    createTask(@Body() createTaskDto: CreateTaskDto) {
        return this.taskService.createTask(createTaskDto)
    }
}
