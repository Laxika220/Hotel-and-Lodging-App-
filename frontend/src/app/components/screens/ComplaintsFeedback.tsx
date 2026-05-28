import { MessageSquare, Star, TrendingUp, AlertCircle, CheckCircle, Clock, Smile, Meh, Frown } from "lucide-react";

type Sentiment = "positive" | "neutral" | "negative";

interface Feedback {
  id: number;
  guest: string;
  room: string;
  type: "complaint" | "feedback" | "review";
  sentiment: Sentiment;
  rating: number;
  message: string;
  category: string;
  status: "open" | "in-progress" | "resolved";
  date: string;
  priority: "low" | "medium" | "high";
}

const feedbacks: Feedback[] = [
  {
    id: 1,
    guest: "Sarah Johnson",
    room: "305",
    type: "complaint",
    sentiment: "negative",
    rating: 2,
    message: "Room AC not working properly, temperature control issue",
    category: "Room Facilities",
    status: "in-progress",
    date: "May 8, 10:30 AM",
    priority: "high",
  },
  {
    id: 2,
    guest: "Michael Chen",
    room: "201",
    type: "review",
    sentiment: "positive",
    rating: 5,
    message: "Exceptional service! The staff was incredibly helpful and the room was spotless.",
    category: "Service",
    status: "resolved",
    date: "May 8, 9:15 AM",
    priority: "low",
  },
  {
    id: 3,
    guest: "Emma Davis",
    room: "412",
    type: "feedback",
    sentiment: "neutral",
    rating: 3,
    message: "Breakfast variety could be improved. Would love to see more vegetarian options.",
    category: "Food & Beverage",
    status: "open",
    date: "May 8, 8:45 AM",
    priority: "medium",
  },
  {
    id: 4,
    guest: "James Wilson",
    room: "105",
    type: "complaint",
    sentiment: "negative",
    rating: 2,
    message: "Noise from adjacent room was very disturbing during late night hours.",
    category: "Room Comfort",
    status: "open",
    date: "May 7, 11:20 PM",
    priority: "high",
  },
  {
    id: 5,
    guest: "Lisa Brown",
    room: "308",
    type: "review",
    sentiment: "positive",
    rating: 5,
    message: "Amazing experience! The spa services were world-class. Will definitely return.",
    category: "Amenities",
    status: "resolved",
    date: "May 7, 6:30 PM",
    priority: "low",
  },
];

const sentimentConfig: Record<Sentiment, { icon: any; color: string; bgColor: string; label: string }> = {
  positive: { icon: Smile, color: "text-green-600", bgColor: "bg-green-100", label: "Positive" },
  neutral: { icon: Meh, color: "text-amber-600", bgColor: "bg-amber-100", label: "Neutral" },
  negative: { icon: Frown, color: "text-red-600", bgColor: "bg-red-100", label: "Negative" },
};

const statusConfig = {
  open: { label: "Open", color: "text-red-700", bgColor: "bg-red-100" },
  "in-progress": { label: "In Progress", color: "text-blue-700", bgColor: "bg-blue-100" },
  resolved: { label: "Resolved", color: "text-green-700", bgColor: "bg-green-100" },
};

export function ComplaintsFeedback() {
  const totalFeedback = feedbacks.length;
  const avgRating = (feedbacks.reduce((sum, f) => sum + f.rating, 0) / totalFeedback).toFixed(1);
  const openComplaints = feedbacks.filter((f) => f.type === "complaint" && f.status !== "resolved").length;
  const positiveFeedback = feedbacks.filter((f) => f.sentiment === "positive").length;

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Complaints & Feedback</h1>
          <p className="text-slate-600 mt-1">Customer feedback and resolution tracking</p>
        </div>
        <button className="px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-all shadow-lg shadow-amber-500/30">
          Export Report
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Total Feedback</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-2">{totalFeedback}</h3>
              <p className="text-xs text-slate-500 mt-1">Last 7 days</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Average Rating</p>
              <h3 className="text-3xl font-bold text-amber-600 mt-2">{avgRating}</h3>
              <div className="flex items-center gap-1 mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
              <Star className="w-6 h-6 text-amber-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Open Complaints</p>
              <h3 className="text-3xl font-bold text-red-600 mt-2">{openComplaints}</h3>
              <p className="text-xs text-slate-500 mt-1">Require attention</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Positive Reviews</p>
              <h3 className="text-3xl font-bold text-green-600 mt-2">{positiveFeedback}</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                +15% from last week
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Smile className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Sentiment Analysis */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <h3 className="font-bold text-lg text-slate-900 mb-4">Sentiment Analysis</h3>
        <div className="grid grid-cols-3 gap-4">
          {Object.entries(sentimentConfig).map(([sentiment, config]) => {
            const count = feedbacks.filter((f) => f.sentiment === sentiment).length;
            const percentage = ((count / totalFeedback) * 100).toFixed(0);
            return (
              <div key={sentiment} className={`p-5 rounded-xl border-2 ${config.bgColor} border-current/30`}>
                <div className="flex items-center gap-3 mb-3">
                  <config.icon className={`w-8 h-8 ${config.color}`} />
                  <div>
                    <p className={`text-2xl font-bold ${config.color}`}>{count}</p>
                    <p className={`text-sm ${config.color}`}>{config.label}</p>
                  </div>
                </div>
                <div className="w-full bg-white rounded-full h-2">
                  <div className={`h-2 rounded-full ${config.color.replace("text", "bg")}`} style={{ width: `${percentage}%` }}></div>
                </div>
                <p className="text-xs text-slate-600 mt-2">{percentage}% of total feedback</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Feedback List */}
      <div className="bg-white rounded-xl border border-slate-200">
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-lg text-slate-900">Recent Feedback</h3>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 text-sm font-medium">
                All
              </button>
              <button className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 text-sm font-medium">
                Complaints
              </button>
              <button className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 text-sm font-medium">
                Reviews
              </button>
            </div>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {feedbacks.map((feedback) => {
            const sentimentInfo = sentimentConfig[feedback.sentiment];
            const statusInfo = statusConfig[feedback.status];
            return (
              <div key={feedback.id} className="p-6 hover:bg-slate-50 transition-all">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 ${sentimentInfo.bgColor} rounded-full flex items-center justify-center flex-shrink-0`}>
                    <sentimentInfo.icon className={`w-6 h-6 ${sentimentInfo.color}`} />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h4 className="font-bold text-slate-900">{feedback.guest}</h4>
                          <span className="text-sm text-slate-500">Room {feedback.room}</span>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusInfo.color} ${statusInfo.bgColor}`}>
                            {statusInfo.label}
                          </span>
                          {feedback.priority === "high" && (
                            <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded-full text-xs font-medium">
                              High Priority
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < feedback.rating ? "fill-amber-400 text-amber-400" : "text-slate-300"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-xs text-slate-500">•</span>
                          <span className="text-xs text-slate-500">{feedback.category}</span>
                          <span className="text-xs text-slate-500">•</span>
                          <span className="text-xs text-slate-500">{feedback.date}</span>
                        </div>
                        <p className="text-slate-700">{feedback.message}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mt-3">
                      {feedback.status !== "resolved" && (
                        <>
                          <button className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all text-sm font-medium">
                            Take Action
                          </button>
                          <button className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all text-sm font-medium flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" />
                            Resolve
                          </button>
                        </>
                      )}
                      <button className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-all text-sm font-medium">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Resolution Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 border border-slate-200">
          <h3 className="font-bold text-lg text-slate-900 mb-4">Resolution Tracking</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-slate-900">Resolved</p>
                  <p className="text-sm text-slate-600">Average time: 2.5 hours</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-green-600">
                {feedbacks.filter((f) => f.status === "resolved").length}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-slate-900">In Progress</p>
                  <p className="text-sm text-slate-600">Being addressed</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-blue-600">
                {feedbacks.filter((f) => f.status === "in-progress").length}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="font-medium text-slate-900">Open</p>
                  <p className="text-sm text-slate-600">Awaiting response</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-red-600">
                {feedbacks.filter((f) => f.status === "open").length}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="w-6 h-6" />
            <h3 className="font-bold text-lg">Customer Satisfaction Trend</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-white/20 backdrop-blur-sm rounded-lg">
              <span>This Week</span>
              <span className="font-bold text-xl">92%</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-white/20 backdrop-blur-sm rounded-lg">
              <span>Last Week</span>
              <span className="font-bold text-xl">89%</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-white/20 backdrop-blur-sm rounded-lg">
              <span>Monthly Average</span>
              <span className="font-bold text-xl">90%</span>
            </div>
          </div>
          <div className="mt-4 p-3 bg-white/10 backdrop-blur-sm rounded-lg">
            <p className="text-sm text-blue-100">
              <TrendingUp className="w-4 h-4 inline mr-1" />
              +3% improvement from last week
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
