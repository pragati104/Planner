import React, { useEffect, useState } from "react";
import "animate.css";
import {
  Badge,
  Card,
  Tag,
  Select,
  Modal,
  Form,
  Input,
  Button,
  DatePicker,
  Empty,
  Popconfirm,
} from "antd";
import { Delete, Plus } from "lucide-react";
import { usePlanner } from "./store/usePlanner";
import moment from "moment/moment";

const App = () => {
  const [form] = Form.useForm();
  const [open, setOpen] = useState(false);
  const [timer, setTimer] = useState(new Date().toLocaleTimeString());
  const { tasks, addTasks, deleteTask, updateStatus, deleteAllTask } =
    usePlanner();
  const highestTask = tasks.filter((item) => item.priority === "highest");
  const mediumTask = tasks.filter((item) => item.priority === "medium");
  const lowestTask = tasks.filter((item) => item.priority === "lowest");

  const createTask = (value) => {
    value.status = "Pending";
    value.id = Date.now();
    value.createdAt = new Date();
    addTasks(value);
    handleClose();
  };

  const handleClose = () => {
    setOpen(false);
    form.resetFields();
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(new Date().toLocaleTimeString());
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="bg-gray-200 h-screen overflow-hidden">
      <nav className="bg-linear-to-r from-rose-500 via-slate-800 to-slate-900 text-white bg-white h-[60px] fixed top-0 left-0 w-full flex justify-between items-center px-8 ">
        <div className="flex items-center">
          <button
            className="w-10 h-10 bg-[radial-gradient(circle_at_center,#30cfd0_0%,#330867_50%,hsl(276.5_77.17638877340369%_50.571889692789036%)_100%)]
 rounded-full text-white font-medium"
          >
            PL
          </button>
          <h1 className="font-bold text-2xl ml-px">anner</h1>
        </div>
        <div className="flex gap-4 items-center">
          <h1 className="text-2xl font-bold lg:block hidden">{timer}</h1>
          <DatePicker />
          <button
            onClick={() => setOpen(true)}
            className="focus:shadow-lg hover:scale-105 transition-transform items-center duration-300 py-2 px-1 rounded text-sm bg-linear-to-br from-blue-500 via-violet-500 to-blue-500 text-white flex gap-1 font-medium"
          >
            {" "}
            <Plus className="w-4 h-4" />
            Add Task
          </button>
          <Popconfirm
            title="Do you want to delete all tasks?"
            onConfirm={() => deleteAllTask()}
          >
            <button className="focus:shadow-lg hover:scale-105 transition-transform items-center duration-300 py-2 px-1 rounded text-sm bg-linear-to-br from-rose-500 via-red-500 to-rose-500 text-white flex gap-1 font-medium">
              <Delete className="w-4 h-4" />
              Delete all task
            </button>
          </Popconfirm>
        </div>
      </nav>
      <section className="fixed top-[60px] left-0 h-[calc(100%-120px)] w-full overflow-x-auto overflow-y-visible grid lg:grid-cols-3 gap-8 ">
        <div className="my-8 mx-8 lg:h-full lg:min-h-0 h-[300px]">
          <Badge.Ribbon
            text="Highest"
            className="bg-linear-to-br! from-rose-600! via-pink-500! to-rose-500! font-medium! z-2000! "
          />
          <div className="bg-white rounded-lg h-full min-h-0 overflow-auto p-6 space-y-8">
            <div className="flex flex-col gap-8 ">
              {highestTask.length === 0 && (
                <>
                  <Empty description="There is no task added here." />
                  <button
                    onClick={() => setOpen(true)}
                    className="w-fit mx-auto focus:shadow-lg hover:scale-105 transition-transform items-center duration-300 py-2 px-1 rounded text-sm bg-linear-to-br from-blue-500 via-violet-500 to-blue-500 text-white flex gap-1 font-medium"
                  >
                    {" "}
                    <Plus className="w-4 h-4" />
                    Add Task
                  </button>
                </>
              )}
              {highestTask.map((item, index) => (
                <Card key={index} hoverable>
                  <Card.Meta
                    title={<label className="capitalize">{item.title}</label>}
                    description={
                      <label className="capitalize">{item.description}</label>
                    }
                  />
                  <div className="mt-3 flex justify-between">
                    <div>
                      {item.status === "pending" && <Tag>{item.status}</Tag>}

                      <Tag
                        className="bg-rose-500! border-rose-500! text-white!"
                        onClick={() => deleteTask(item.id)}
                      >
                        Delete
                      </Tag>
                    </div>
                    <Select
                      size="small"
                      placeholder="Change Status"
                      onChange={(status) => updateStatus(item.id, status)}
                    >
                      <Select.Option value="pending">Pending</Select.Option>
                      <Select.Option value="inprogress">
                        inProgress
                      </Select.Option>
                      <Select.Option value="completed">Completed</Select.Option>
                    </Select>
                  </div>
                  <label className="text-slate-600 text-xs flex mt-3">
                    {moment(item.createdAt).format("DD MM YYYY HH:MM A")}
                  </label>
                </Card>
              ))}
            </div>
          </div>
        </div>
        <div className="my-8 mx-8 lg:h-full lg:min-h-0 h-[300px]">
          <Badge.Ribbon
            text="Medium"
            className="bg-linear-to-br! from-indigo-600! via-blue-500! to-indigo-500! font-medium! z-2000! "
          />
          <div className="bg-white rounded-lg h-full min-h-0 overflow-auto">
            <div className="bg-white rounded-lg h-full min-h-0 overflow-auto p-6 space-y-8">
              <div className="flex flex-col gap-8 ">
                {mediumTask.length === 0 && (
                  <>
                    <Empty description="There is no task added here." />
                    <button
                      onClick={() => setOpen(true)}
                      className="w-fit mx-auto focus:shadow-lg hover:scale-105 transition-transform items-center duration-300 py-2 px-1 rounded text-sm bg-linear-to-br from-blue-500 via-violet-500 to-blue-500 text-white flex gap-1 font-medium"
                    >
                      {" "}
                      <Plus className="w-4 h-4" />
                      Add Task
                    </button>
                  </>
                )}
                {mediumTask.map((item, index) => (
                  <Card key={index} hoverable>
                    <Card.Meta
                      title={<label className="capitalize">{item.title}</label>}
                      description={
                        <label className="capitalize">{item.description}</label>
                      }
                    />
                    <div className="mt-3 flex justify-between">
                      <div>
                        <Tag>{item.status}</Tag>
                        <Tag
                          className="bg-rose-500! border-rose-500! text-white!"
                          onClick={() => deleteTask(item.id)}
                        >
                          Delete
                        </Tag>
                      </div>
                      <Select size="small" placeholder="Change Status">
                        <Select.Option value="pending">Pending</Select.Option>
                        <Select.Option value="inprogress">
                          inProgress
                        </Select.Option>
                        <Select.Option value="completed">
                          Completed
                        </Select.Option>
                      </Select>
                    </div>
                    <label className="text-slate-600 text-xs flex mt-3">
                      {moment(item.createdAt).format("DD MM YYYY HH:MM A")}
                    </label>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="m-8 lg:h-full lg:min-h-0 h-[300px]">
          <Badge.Ribbon
            text="Lowest"
            className="bg-linear-to-br! from-amber-600! via-orange-500! to-amber-500! font-medium! z-2000! "
          />
          <div className="bg-white rounded-lg h-full min-h-0 overflow-auto">
            <div className="bg-white rounded-lg h-full min-h-0 overflow-auto p-6 space-y-8">
              <div className="flex flex-col gap-8 ">
                {lowestTask.length === 0 && (
                  <>
                    <Empty description="There is no task added here." />
                    <button
                      onClick={() => setOpen(true)}
                      className="w-fit mx-auto focus:shadow-lg hover:scale-105 transition-transform items-center duration-300 py-2 px-1 rounded text-sm bg-linear-to-br from-blue-500 via-violet-500 to-blue-500 text-white flex gap-1 font-medium"
                    >
                      {" "}
                      <Plus className="w-4 h-4" />
                      Add Task
                    </button>
                  </>
                )}
                {lowestTask.map((item, index) => (
                  <Card key={index} hoverable>
                    <Card.Meta
                      title={<label className="capitalize">{item.title}</label>}
                      description={
                        <label className="capitalize">{item.description}</label>
                      }
                    />
                    <div className="mt-3 flex justify-between">
                      <div>
                        <Tag>{item.status}</Tag>
                        <Tag
                          className="bg-rose-500! border-rose-500! text-white!"
                          onClick={() => deleteTask(item.id)}
                        >
                          Delete
                        </Tag>
                      </div>
                      <Select size="small" placeholder="Change Status">
                        <Select.Option value="pending">Pending</Select.Option>
                        <Select.Option value="inprogress">
                          inProgress
                        </Select.Option>
                        <Select.Option value="completed">
                          Completed
                        </Select.Option>
                      </Select>
                    </div>
                    <label className="text-slate-600 text-xs flex mt-3">
                      {moment(item.createdAt).format("DD MM YYYY HH:MM A")}
                    </label>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-linear-to-l from-rose-500 via-slate-800 to-slate-900 text-white bg-white h-[60px] fixed bottom-0 left-0 w-full flex items-center justify-between px-8 ">
        <h1 className="text-2xl font-bold hover:underline">
          Total Tasks-{tasks.length}
        </h1>
        <a href="https://www.codingott.com/" className="">
          CodingOtt.com
        </a>
      </footer>
      <Modal
        open={open}
        footer={null}
        onCancel={handleClose}
        maskClosable={false}
      >
        <h1 className="text-lg font-medium mb-3">New task</h1>
        <Form onFinish={createTask} form={form}>
          <Form.Item name="title" rules={[{ required: true }]}>
            <Input placeholder="Task name" size="large" />
          </Form.Item>
          <Form.Item name="description" rules={[{ required: true }]}>
            <Input.TextArea
              placeholder="Task description goes here!!!"
              rows={5}
            />
          </Form.Item>
          <Form.Item name="priority" rules={[{ required: true }]}>
            <Select size="large" placeholder="Choose priority">
              <Select.Option value="highest">Highest</Select.Option>
              <Select.Option value="medium">Medium</Select.Option>
              <Select.Option value="lowest">Lowest</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item>
            <Button htmlType="submit" type="primary">
              Submit
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default App;
