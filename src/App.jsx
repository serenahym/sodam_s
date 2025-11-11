import React, { useState, useEffect } from 'react';
import { Calendar, Users, Phone, User, Plus, Edit2, Trash2, Search, DoorOpen } from 'lucide-react';

const ROOMS = ['1A', '3A', '4A', '4B'];
const TABLES = ['2B1', '2B2', '2B3', '2B4', '3B1', '3B2', '3B3', '3B4'];

export default function App() {
  const [reservations, setReservations] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchDate, setSearchDate] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    seatType: 'table',
    seat: '',
    memo: ''
  });

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setSearchDate(today);
  }, []);

  const handleSubmit = () => {
    if (!formData.name || !formData.phone || !formData.date || !formData.time || !formData.seat) {
      alert('필수 항목을 모두 입력해주세요!');
      return;
    }
    
    if (editingId) {
      setReservations(reservations.map(r => 
        r.id === editingId ? { ...formData, id: editingId } : r
      ));
    } else {
      const newReservation = {
        ...formData,
        id: Date.now()
      };
      setReservations([...reservations, newReservation]);
    }
    
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      date: '',
      time: '',
      guests: 2,
      seatType: 'table',
      seat: '',
      memo: ''
    });
    setShowModal(false);
    setEditingId(null);
  };

  const handleEdit = (reservation) => {
    setFormData(reservation);
    setEditingId(reservation.id);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (confirm('정말 삭제하시겠습니까?')) {
      setReservations(reservations.filter(r => r.id !== id));
    }
  };

  const filteredReservations = searchDate
    ? reservations.filter(r => r.date === searchDate)
    : reservations;

  const sortedReservations = [...filteredReservations].sort((a, b) => {
    if (a.date !== b.date) return a.date.localeCompare(b.date);
    return a.time.localeCompare(b.time);
  });

  const getRoomStatus = (room) => {
    if (!searchDate) return { total: 0, reservations: [] };
    const roomReservations = reservations.filter(
      r => r.date === searchDate && r.seatType === 'room' && r.seat === room
    );
    return { total: roomReservations.length, reservations: roomReservations };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">🍽️ 식당 예약 관리</h1>
              <p className="text-gray-600">예약 현황을 한눈에 확인하고 관리하세요</p>
            </div>
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-semibold transition-colors shadow-md"
            >
              <Plus size={20} />
              새 예약
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex items-center gap-3 mb-2">
              <Search className="text-blue-500" size={24} />
              <span className="font-semibold text-gray-700">날짜 검색</span>
            </div>
            <input
              type="date"
              value={searchDate}
              onChange={(e) => setSearchDate(e.target.value)}
              className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 mb-1">전체 예약</p>
                <p className="text-3xl font-bold">{reservations.length}</p>
              </div>
              <Calendar size={40} className="opacity-80" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 mb-1">선택일 예약</p>
                <p className="text-3xl font-bold">
                  {searchDate ? filteredReservations.length : 0}
                </p>
              </div>
              <Users size={40} className="opacity-80" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <DoorOpen className="text-purple-500" size={28} />
            <h2 className="text-xl font-bold text-gray-800">
              룸 현황 {searchDate && `(${searchDate})`}
            </h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {ROOMS.map(room => {
              const status = getRoomStatus(room);
              const isOccupied = status.total > 0;
              
              return (
                <div
                  key={room}
                  className={`rounded-xl p-4 border-2 transition-all ${
                    isOccupied 
                      ? 'bg-red-50 border-red-300' 
                      : 'bg-green-50 border-green-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-lg text-gray-800">{room} 룸</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      isOccupied 
                        ? 'bg-red-200 text-red-700' 
                        : 'bg-green-200 text-green-700'
                    }`}>
                      {isOccupied ? '예약중' : '이용가능'}
                    </span>
                  </div>
                  
                  {status.total > 0 && (
                    <div className="space-y-1">
                      {status.reservations.map(r => (
                        <div key={r.id} className="text-xs text-gray-600 bg-white rounded p-2">
                          <div className="font-semibold">{r.time} - {r.name}</div>
                          <div className="text-gray-500">{r.guests}명</div>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {status.total === 0 && (
                    <p className="text-sm text-gray-500">예약 없음</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-6 bg-gradient-to-r from-red-500 to-orange-500">
            <h2 className="text-xl font-bold text-white">
              {searchDate ? `${searchDate} 예약 목록` : '전체 예약 목록'}
            </h2>
          </div>

          <div className="p-6">
            {sortedReservations.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <Calendar size={48} className="mx-auto mb-4 opacity-50" />
                <p className="text-lg">예약이 없습니다</p>
              </div>
            ) : (
              <div className="space-y-3">
                {sortedReservations.map((reservation) => (
                  <div
                    key={reservation.id}
                    className="border-2 border-gray-100 rounded-xl p-4 hover:border-red-300 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1 grid grid-cols-2 md:grid-cols-5 gap-4">
                        <div className="flex items-center gap-2">
                          <User className="text-gray-400" size={18} />
                          <div>
                            <p className="text-xs text-gray-500">고객명</p>
                            <p className="font-semibold text-gray-800">{reservation.name}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Phone className="text-gray-400" size={18} />
                          <div>
                            <p className="text-xs text-gray-500">연락처</p>
                            <p className="font-semibold text-gray-800">{reservation.phone}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Calendar className="text-gray-400" size={18} />
                          <div>
                            <p className="text-xs text-gray-500">예약일시</p>
                            <p className="font-semibold text-gray-800">
                              {reservation.date} {reservation.time}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Users className="text-gray-400" size={18} />
                          <div>
                            <p className="text-xs text-gray-500">인원</p>
                            <p className="font-semibold text-gray-800">
                              {reservation.guests}명
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <DoorOpen className="text-gray-400" size={18} />
                          <div>
                            <p className="text-xs text-gray-500">좌석</p>
                            <p className="font-semibold text-gray-800">
                              {reservation.seatType === 'room' ? `${reservation.seat} 룸` : `${reservation.seat} 테이블`}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 ml-4">
                        <button
                          onClick={() => handleEdit(reservation)}
                          className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(reservation.id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>

                    {reservation.memo && (
                      <div className="mt-3 pt-3 border-t border-gray-100">
                        <p className="text-sm text-gray-600">📝 {reservation.memo}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-2xl font-bold text-gray-800">
                {editingId ? '예약 수정' : '새 예약 등록'}
              </h3>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  고객명 *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-red-500 focus:outline-none"
                  placeholder="홍길동"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  연락처 *
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-red-500 focus:outline-none"
                  placeholder="010-1234-5678"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    예약 날짜 *
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-red-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    예약 시간 *
                  </label>
                  <input
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-red-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  인원수 *
                </label>
                <input
                  type="number"
                  min="1"
                  value={formData.guests}
                  onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) || 1 })}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-red-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  좌석 유형 *
                </label>
                <div className="flex gap-4 mb-3">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="seatType"
                      value="table"
                      checked={formData.seatType === 'table'}
                      onChange={(e) => setFormData({ ...formData, seatType: e.target.value, seat: '' })}
                      className="w-4 h-4"
                    />
                    <span className="font-medium">테이블</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="seatType"
                      value="room"
                      checked={formData.seatType === 'room'}
                      onChange={(e) => setFormData({ ...formData, seatType: e.target.value, seat: '' })}
                      className="w-4 h-4"
                    />
                    <span className="font-medium">룸</span>
                  </label>
                </div>

                <select
                  value={formData.seat}
                  onChange={(e) => setFormData({ ...formData, seat: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-red-500 focus:outline-none"
                >
                  <option value="">
                    {formData.seatType === 'room' ? '룸 선택' : '테이블 선택'}
                  </option>
                  {(formData.seatType === 'room' ? ROOMS : TABLES).map(seat => (
                    <option key={seat} value={seat}>
                      {seat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  메모
                </label>
                <textarea
                  value={formData.memo}
                  onChange={(e) => setFormData({ ...formData, memo: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-red-500 focus:outline-none"
                  rows="3"
                  placeholder="특별 요청사항이나 참고사항"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={resetForm}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                >
                  취소
                </button>
                <button
                  onClick={handleSubmit}
                  className="flex-1 px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl font-semibold transition-colors"
                >
                  {editingId ? '수정하기' : '등록하기'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}