"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function DashboardPage() {
  // 模拟用户数据
  const userProfile = {
    name: "范延哲",
    studentId: "240594010",
    major: "人工智能",
    university: "武汉商学院",
    grade: "大二",
    mbtiType: "INTJ",
    lastTestDate: "2025-06-15"
  }

  const recentActivities = [
    { id: 1, title: "完成了MBTI性格测试", date: "2025-06-15 14:30", status: "已完成" },
    { id: 2, title: "与AI顾问对话", date: "2025-06-14 10:15", status: "进行中" },
    { id: 3, title: "查看了职业推荐", date: "2025-06-13 16:45", status: "已查看" },
  ]

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">个人仪表盘</h1>
        <p className="text-gray-600 mt-2">欢迎回来，{userProfile.name}！</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* 个人信息卡片 */}
        <Card>
          <CardHeader>
            <CardTitle>个人信息</CardTitle>
            <CardDescription>你的基本资料</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">姓名：</span>
              <span className="font-medium">{userProfile.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">学号：</span>
              <span className="font-medium">{userProfile.studentId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">专业：</span>
              <span className="font-medium">{userProfile.major}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">学校：</span>
              <span className="font-medium">{userProfile.university}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">年级：</span>
              <span className="font-medium">{userProfile.grade}</span>
            </div>
          </CardContent>
        </Card>

        {/* MBTI结果卡片 */}
        <Card>
          <CardHeader>
            <CardTitle>MBTI结果</CardTitle>
            <CardDescription>最近一次测试</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <div className="text-6xl font-black bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
              {userProfile.mbtiType}
            </div>
            <p className="text-gray-600 mb-4">测试时间：{userProfile.lastTestDate}</p>
            <div className="space-y-3">
              <Button className="w-full">
                <Link href="/results">查看详细报告</Link>
              </Button>
              <Button variant="outline" className="w-full">
                <Link href="/mbti-test">重新测试</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* 快速操作卡片 */}
        <Card>
          <CardHeader>
            <CardTitle>快速操作</CardTitle>
            <CardDescription>常用功能</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start" variant="outline">
              <Link href="/mbti-test" className="flex items-center">
                <span className="mr-2">📝</span> 进行MBTI测试
              </Link>
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Link href="/careers" className="flex items-center">
                <span className="mr-2">🎯</span> 查看职业推荐
              </Link>
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Link href="/chat" className="flex items-center">
                <span className="mr-2">🤖</span> 咨询AI顾问
              </Link>
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Link href="/profile" className="flex items-center">
                <span className="mr-2">⚙️</span> 编辑个人资料
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* 最近活动 */}
      <Card>
        <CardHeader>
          <CardTitle>最近活动</CardTitle>
          <CardDescription>你的学习和测试记录</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div 
                key={activity.id} 
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div>
                  <h4 className="font-medium text-gray-900">{activity.title}</h4>
                  <p className="text-sm text-gray-600">{activity.date}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  activity.status === "已完成" 
                    ? "bg-green-100 text-green-800"
                    : activity.status === "进行中"
                    ? "bg-blue-100 text-blue-800"
                    : "bg-gray-100 text-gray-800"
                }`}>
                  {activity.status}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 数据统计 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">测试完成度</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">85%</div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 w-4/5"></div>
              </div>
              <p className="text-sm text-gray-600 mt-2">已完成42/50道题目</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">职业匹配度</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">92%</div>
              <p className="text-sm text-gray-600">与推荐职业高度匹配</p>
              <p className="text-xs text-gray-500 mt-2">AI应用工程师、数据分析师</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">学习进度</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">3/5</div>
              <p className="text-sm text-gray-600">已完成的技能课程</p>
              <p className="text-xs text-gray-500 mt-2">Python、人工智能导论、机器学习</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}