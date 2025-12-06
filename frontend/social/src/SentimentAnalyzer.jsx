import React, { useState } from 'react';
import {
    FileText, MessageSquare, Sparkles, AlertCircle, TrendingUp,
    Smile, Frown, Minus, Zap, Brain, Target, Hash, Quote,
    Lightbulb, BarChart2, Globe
} from 'lucide-react';

const SentimentAnalyzer = () => {
    const [text, setText] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleAnalyze = async () => {
        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const response = await fetch('http://localhost:3000/analyze', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ text }),
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const data = await response.json();
            setResult(data);
        } catch (err) {
            setError('Failed to analyze sentiment. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const getSentimentColor = (sentiment) => {
        const s = sentiment?.toLowerCase();
        if (s === 'positive') return 'text-green-400';
        if (s === 'negative') return 'text-red-400';
        return 'text-amber-400';
    };

    const getSentimentBg = (sentiment) => {
        const s = sentiment?.toLowerCase();
        if (s === 'positive') return 'bg-green-500/20 border-green-500/30';
        if (s === 'negative') return 'bg-red-500/20 border-red-500/30';
        return 'bg-amber-500/20 border-amber-500/30';
    };

    const getScoreColor = (score) => {
        if (score > 0) return 'text-green-400';
        if (score < 0) return 'text-red-400';
        return 'text-amber-400';
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-fuchsia-900 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden font-sans">
            <div className="fixed inset-0 -z-10">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/30 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-500/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-500"></div>
            </div>

            {/* Dot Pattern Overlay */}
            <div className="fixed inset-0 -z-10 opacity-10">
                <div className="absolute inset-0" style={{
                    backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                    backgroundSize: '30px 30px'
                }}></div>
            </div>

            <div className="max-w-7xl mx-auto relative">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-indigo-500 via-purple-500 to-fuchsia-500 rounded-3xl mb-6 shadow-2xl shadow-purple-500/50 backdrop-blur-xl border border-white/20 relative group">
                        <div className="absolute inset-0 bg-gradient-to-br from-indigo-400 to-fuchsia-400 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
                        <Sparkles className="w-12 h-12 text-white relative z-10 group-hover:scale-110 transition-transform" />
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg tracking-tight">AI Sentiment Analyzer</h2>
                    <p className="text-indigo-200 max-w-3xl mx-auto text-lg leading-relaxed">
                        Harness the power of advanced AI to analyze sentiment patterns, emotional spectrums, and hidden themes.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto mb-8">
                    <div className="group relative">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
                        <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl hover:shadow-indigo-500/20 transition-all h-full">
                            <label htmlFor="text" className="flex items-center gap-4 mb-6">
                                <div className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl shadow-lg shadow-indigo-500/50">
                                    <FileText className="w-7 h-7 text-white" />
                                </div>
                                <div>
                                    <span className="text-white block font-semibold text-lg">Content to Analyze</span>
                                    <span className="text-indigo-300 text-sm">Paste the text you want to analyze</span>
                                </div>
                            </label>
                            <textarea
                                id="text"
                                value={text}
                                onChange={(e) => setText(e.target.value)}
                                placeholder="Enter the text you want to analyze..."
                                rows={8}
                                className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all resize-none text-white placeholder:text-indigo-300/50 backdrop-blur-sm hover:bg-white/10"
                            />
                        </div>
                    </div>
                </div>

                {/* Analyze Button */}
                <div className="mb-12 relative group max-w-md mx-auto">
                    <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-fuchsia-500 rounded-3xl blur-lg opacity-50 group-hover:opacity-75 transition duration-300"></div>
                    <button
                        onClick={handleAnalyze}
                        disabled={loading || !text}
                        className="relative w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600 text-white py-4 rounded-3xl hover:from-indigo-500 hover:via-purple-500 hover:to-fuchsia-500 disabled:from-gray-600 disabled:via-gray-700 disabled:to-gray-800 disabled:cursor-not-allowed transition-all shadow-2xl flex items-center justify-center gap-4 border border-white/20 backdrop-blur-sm disabled:opacity-50 transform hover:scale-[1.02] disabled:transform-none"
                    >
                        {loading ? (
                            <>
                                <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                <span className="text-lg font-medium">Analyzing...</span>
                            </>
                        ) : (
                            <>
                                <Zap className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                                <span className="text-lg font-medium">Analyze Sentiment</span>
                                <Sparkles className="w-5 h-5 group-hover:scale-110 transition-transform" />
                            </>
                        )}
                    </button>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="mb-10 relative group animate-in fade-in slide-in-from-top-4">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-red-500 to-pink-500 rounded-3xl blur opacity-40"></div>
                        <div className="relative bg-red-500/20 backdrop-blur-xl border border-red-400/30 rounded-3xl p-6 flex items-start gap-4">
                            <div className="flex items-center justify-center w-12 h-12 bg-red-500/30 rounded-2xl flex-shrink-0 backdrop-blur-sm">
                                <AlertCircle className="w-6 h-6 text-red-200" />
                            </div>
                            <div>
                                <p className="text-white font-semibold">Error Occurred</p>
                                <p className="text-red-200">{error}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Results Section */}
                {result && result.data && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">

                        {/* Top Row: Overall Sentiment & Summary */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Overall Sentiment Card */}
                            <div className="lg:col-span-1 relative group">
                                <div className="absolute -inset-0.5 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-3xl blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
                                <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 h-full flex flex-col justify-between">
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="p-3 bg-blue-500/20 rounded-xl">
                                            <TrendingUp className="w-6 h-6 text-blue-300" />
                                        </div>
                                        <h3 className="text-xl font-bold text-white">Overall Sentiment</h3>
                                    </div>

                                    <div className="text-center py-4">
                                        <div className={`text-5xl font-bold mb-2 ${getSentimentColor(result.data.overall_sentiment.label)}`}>
                                            {result.data.overall_sentiment.label}
                                        </div>
                                        <div className="text-indigo-200 text-sm uppercase tracking-wider font-medium">Confidence: {result.data.overall_sentiment.confidence}%</div>
                                    </div>

                                    <div className="mt-6">
                                        <div className="flex justify-between text-sm text-indigo-200 mb-2">
                                            <span>Score</span>
                                            <span className={getScoreColor(result.data.overall_sentiment.score)}>{result.data.overall_sentiment.score}</span>
                                        </div>
                                        <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full transition-all duration-1000 ${result.data.overall_sentiment.score > 0 ? 'bg-green-500' : result.data.overall_sentiment.score < 0 ? 'bg-red-500' : 'bg-amber-500'
                                                    }`}
                                                style={{ width: `${Math.abs(result.data.overall_sentiment.score) * 100}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Summary Card */}
                            <div className="lg:col-span-2 relative group">
                                <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
                                <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 h-full">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="p-3 bg-purple-500/20 rounded-xl">
                                            <Sparkles className="w-6 h-6 text-purple-300" />
                                        </div>
                                        <h3 className="text-xl font-bold text-white">AI Analysis Summary</h3>
                                    </div>
                                    <div className="bg-white/5 rounded-2xl p-6 border border-white/5">
                                        <p className="text-indigo-100 leading-relaxed text-lg">
                                            {result.data.summary}
                                        </p>
                                    </div>
                                    <div className="mt-4 flex items-center gap-2 text-sm text-indigo-300/70">
                                        <Globe className="w-4 h-4" />
                                        <span>Language: {result.data.meta.dominant_language}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Emotional Spectrum */}
                        <div className="relative group">
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-500 via-rose-500 to-orange-500 rounded-3xl blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
                            <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="p-3 bg-pink-500/20 rounded-xl">
                                        <BarChart2 className="w-6 h-6 text-pink-300" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white">Emotional Spectrum</h3>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6">
                                    {Object.entries(result.data.emotional_spectrum).map(([emotion, value]) => (
                                        <div key={emotion} className="bg-white/5 rounded-2xl p-4 border border-white/5 hover:bg-white/10 transition-colors">
                                            <div className="flex justify-between items-end mb-2">
                                                <span className="capitalize text-indigo-200">{emotion}</span>
                                                <span className="text-white font-bold">{value}%</span>
                                            </div>
                                            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-gradient-to-r from-pink-500 to-orange-500 rounded-full transition-all duration-1000"
                                                    style={{ width: `${value}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Advanced Metrics & Themes */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Advanced Metrics */}
                            <div className="relative group">
                                <div className="absolute -inset-0.5 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-3xl blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
                                <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 h-full">
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="p-3 bg-emerald-500/20 rounded-xl">
                                            <Brain className="w-6 h-6 text-emerald-300" />
                                        </div>
                                        <h3 className="text-xl font-bold text-white">Advanced Metrics</h3>
                                    </div>
                                    <div className="space-y-6">
                                        {Object.entries(result.data.advanced_metrics).map(([metric, value]) => (
                                            <div key={metric}>
                                                <div className="flex justify-between text-indigo-200 mb-2">
                                                    <span className="capitalize">{metric.replace('_', ' ')}</span>
                                                    <span className="text-white font-bold">{value}%</span>
                                                </div>
                                                <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full transition-all duration-1000"
                                                        style={{ width: `${value}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Key Themes */}
                            <div className="relative group">
                                <div className="absolute -inset-0.5 bg-gradient-to-br from-amber-500 to-yellow-500 rounded-3xl blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
                                <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 h-full">
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="p-3 bg-amber-500/20 rounded-xl">
                                            <Hash className="w-6 h-6 text-amber-300" />
                                        </div>
                                        <h3 className="text-xl font-bold text-white">Key Themes</h3>
                                    </div>
                                    <div className="flex flex-wrap gap-3">
                                        {result.data.key_themes.map((theme, index) => (
                                            <span
                                                key={index}
                                                className="px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-200 text-sm font-medium hover:bg-amber-500/20 transition-colors cursor-default"
                                            >
                                                #{theme}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Aspect Based Analysis */}
                        <div className="relative group">
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-3xl blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
                            <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="p-3 bg-cyan-500/20 rounded-xl">
                                        <Target className="w-6 h-6 text-cyan-300" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white">Aspect Analysis</h3>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {result.data.aspect_based_analysis.map((item, index) => (
                                        <div key={index} className={`rounded-2xl p-6 border backdrop-blur-sm transition-all hover:transform hover:scale-[1.02] ${getSentimentBg(item.sentiment)}`}>
                                            <div className="flex justify-between items-start mb-4">
                                                <h4 className="text-white font-bold text-lg">{item.aspect}</h4>
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${item.sentiment === 'Positive' ? 'bg-green-500/20 text-green-300' :
                                                    item.sentiment === 'Negative' ? 'bg-red-500/20 text-red-300' :
                                                        'bg-amber-500/20 text-amber-300'
                                                    }`}>
                                                    {item.sentiment}
                                                </span>
                                            </div>
                                            <div className="flex gap-3">
                                                <Quote className="w-5 h-5 text-indigo-300 flex-shrink-0 opacity-50" />
                                                <p className="text-indigo-100 text-sm italic opacity-90">"{item.quote}"</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Recommendation */}
                        <div className="relative group">
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-3xl blur opacity-40 group-hover:opacity-60 transition duration-300"></div>
                            <div className="relative bg-gradient-to-br from-yellow-500/10 to-orange-500/10 backdrop-blur-xl border border-yellow-500/30 rounded-3xl p-8">
                                <div className="flex items-start gap-5">
                                    <div className="p-4 bg-yellow-500/20 rounded-2xl flex-shrink-0">
                                        <Lightbulb className="w-8 h-8 text-yellow-300" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-2">AI Recommendation</h3>
                                        <p className="text-yellow-100/90 text-lg leading-relaxed">
                                            {result.data.recommendation}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                )}

                {/* Footer */}
                <div className="mt-16 text-center pb-8">
                    <div className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 hover:bg-white/10 transition-colors">
                        <Sparkles className="w-5 h-5 text-indigo-300" />
                        <p className="text-indigo-200 font-medium">Powered by Advanced AI • Real-time Sentiment Analysis</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SentimentAnalyzer;
