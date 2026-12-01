import React, { useMemo, useState } from 'react';
import { CalendarRange, Check, Clock, DoorOpen, LayoutGrid } from 'lucide-react';
import {
  IKAME_MEETING_ROOMS,
  IkameMeetingRoom,
  PEAK_VIEW_FLOORS,
  PeakViewFloor,
  RoomEquipment,
  WORKING_HOURS,
  formatHourLabel,
  getFreeRangeUntil,
  getNextFreeRangeStarts,
  isRoomFreeForWindow,
} from '../lib/meetingRooms';

export interface SmartRoomFinderProps {
  startHour: number;
  duration: number;
  selectedRoomId: string;
  onSelectStartHour: (hour: number) => void;
  onSelectRoom: (roomId: string) => void;
  minSeats?: number;
  onMinSeatsChange?: (seats: number) => void;
  floorFilter?: 'Tất cả' | PeakViewFloor;
  onFloorFilterChange?: (floor: 'Tất cả' | PeakViewFloor) => void;
  showEquipmentFilters?: boolean;
  equipmentFilter?: RoomEquipment[];
  onToggleEquipment?: (eq: RoomEquipment) => void;
  disabled?: boolean;
  maxListHeight?: number;
  defaultView?: 'cards' | 'matrix';
  /** Hide internal time-slot ribbon if caller doesn't want it (defaults to true = shown) */
  showTimeRibbon?: boolean;
}

export const SmartRoomFinder: React.FC<SmartRoomFinderProps> = ({
  startHour,
  duration,
  selectedRoomId,
  onSelectStartHour,
  onSelectRoom,
  minSeats: controlledMinSeats,
  onMinSeatsChange,
  floorFilter: controlledFloor,
  onFloorFilterChange,
  showEquipmentFilters = false,
  equipmentFilter = [],
  onToggleEquipment,
  disabled = false,
  maxListHeight = 310,
  defaultView = 'cards',
  showTimeRibbon = true,
}) => {
  const [viewMode, setViewMode] = useState<'cards' | 'matrix'>(defaultView);
  const [internalMinSeats, setInternalMinSeats] = useState<number>(4);
  const [internalFloor, setInternalFloor] = useState<'Tất cả' | PeakViewFloor>('Tất cả');

  const minSeats = controlledMinSeats !== undefined ? controlledMinSeats : internalMinSeats;
  const setMinSeats = onMinSeatsChange || setInternalMinSeats;
  const floorFilter = controlledFloor !== undefined ? controlledFloor : internalFloor;
  const setFloorFilter = onFloorFilterChange || setInternalFloor;

  const endHour = Math.min(18, startHour + duration);

  // Filter rooms by floor, capacity & optional equipment
  const filteredBaseRooms = useMemo<IkameMeetingRoom[]>(() => {
    return IKAME_MEETING_ROOMS.filter((room) => {
      if (room.seats < minSeats) return false;
      if (floorFilter !== 'Tất cả' && room.floor !== floorFilter) return false;
      if (equipmentFilter.length > 0 && !equipmentFilter.every((eq) => room.equipment.includes(eq))) {
        return false;
      }
      return true;
    });
  }, [minSeats, floorFilter, equipmentFilter]);

  // Compute live free room counts for each working hour slot (09:00..17:00)
  const slotSummaries = useMemo(() => {
    return WORKING_HOURS.map((h) => {
      const fitsInDay = h + duration <= 18;
      const freeRooms = fitsInDay
        ? filteredBaseRooms.filter((r) => isRoomFreeForWindow(r, h, duration))
        : [];
      return {
        hour: h,
        freeCount: freeRooms.length,
        firstFreeId: freeRooms[0]?.id || null,
        fitsInDay,
      };
    });
  }, [filteredBaseRooms, duration]);

  // Sort cards so rooms free at the active startHour always appear on top
  const sortedRooms = useMemo(() => {
    return filteredBaseRooms
      .map((room) => {
        const free = isRoomFreeForWindow(room, startHour, duration);
        const freeUntil = free ? getFreeRangeUntil(room, startHour, endHour) : null;
        const nextSlots = !free ? getNextFreeRangeStarts(room, startHour, duration, 2) : [];
        return { room, free, freeUntil, nextSlots };
      })
      .sort((a, b) => Number(b.free) - Number(a.free));
  }, [filteredBaseRooms, startHour, endHour, duration]);

  const freeAtSelectedCount = sortedRooms.filter((x) => x.free).length;

  const handlePickSlotHour = (h: number, firstFreeId: string | null) => {
    if (disabled) return;
    onSelectStartHour(h);
    const currentRoom = filteredBaseRooms.find((r) => r.id === selectedRoomId);
    if (!currentRoom || !isRoomFreeForWindow(currentRoom, h, duration)) {
      if (firstFreeId) onSelectRoom(firstFreeId);
    }
  };

  const handlePickRoomAndHour = (roomId: string, hour: number) => {
    if (disabled) return;
    onSelectStartHour(hour);
    onSelectRoom(roomId);
  };

  return (
    <div className="srf-root">
      {/* 1. Smart Time-Slot Availability Ribbon — instant glance at free counts across the day */}
      {showTimeRibbon && (
        <div className="srf-ribbon-wrap">
          <div className="srf-ribbon-head">
            <span className="srf-ribbon-title">
              <Clock size={13.5} style={{ color: 'var(--primary-text)' }} />
              Chọn nhanh khung giờ
            </span>
            <span className="srf-ribbon-summary tabular">
              {formatHourLabel(startHour)} – {formatHourLabel(endHour)} ·{' '}
              <strong style={{ color: freeAtSelectedCount > 0 ? 'var(--success-fg)' : 'var(--warning-fg)' }}>
                {freeAtSelectedCount}/{filteredBaseRooms.length} phòng trống
              </strong>
            </span>
          </div>

          <div className="srf-slot-ribbon" role="radiogroup" aria-label="Khung giờ trống theo ngày">
            {slotSummaries.map((slot) => {
              const isActive = Math.floor(startHour) === slot.hour;
              const isFull = slot.freeCount === 0;
              return (
                <button
                  key={slot.hour}
                  type="button"
                  role="radio"
                  aria-checked={isActive}
                  disabled={disabled || !slot.fitsInDay}
                  className={`srf-slot-chip ${isActive ? 'active' : ''} ${isFull ? 'full' : ''}`}
                  onClick={() => handlePickSlotHour(slot.hour, slot.firstFreeId)}
                  title={
                    !slot.fitsInDay
                      ? 'Vượt quá 18:00 với thời lượng hiện tại'
                      : isFull
                        ? `${formatHourLabel(slot.hour)}: Kín phòng theo bộ lọc`
                        : `${formatHourLabel(slot.hour)}: ${slot.freeCount} phòng đang trống`
                  }
                >
                  <span className="srf-slot-hour tabular">{formatHourLabel(slot.hour)}</span>
                  <span className="srf-slot-count tabular">
                    {!slot.fitsInDay ? 'Quá giờ' : isFull ? 'Kín' : `${slot.freeCount} trống`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. Compact Filter Bar + Danh sách / Bảng giờ Mode Toggle */}
      <div className="srf-toolbar">
        <div className="srf-filters">
          <span className="srf-section-label">
            <DoorOpen size={14} style={{ color: 'var(--primary-text)' }} />
            Peak View
          </span>

          <select
            className="select srf-select"
            value={floorFilter}
            onChange={(e) => setFloorFilter(e.target.value as 'Tất cả' | PeakViewFloor)}
            aria-label="Lọc theo tầng Peak View"
          >
            <option value="Tất cả">Mọi tầng</option>
            {PEAK_VIEW_FLOORS.map((fl) => (
              <option key={fl} value={fl}>
                {fl}
              </option>
            ))}
          </select>

          <select
            className="select srf-select"
            value={minSeats}
            onChange={(e) => setMinSeats(Number(e.target.value))}
            aria-label="Lọc theo sức chứa"
          >
            <option value={0}>Mọi cỡ</option>
            <option value={4}>4+ chỗ</option>
            <option value={10}>10+ chỗ</option>
            <option value={15}>15+ chỗ</option>
            <option value={24}>24+ chỗ</option>
            <option value={30}>30+ chỗ</option>
          </select>

          {showEquipmentFilters &&
            onToggleEquipment &&
            (['TV', 'Bảng trắng', 'Camera'] as RoomEquipment[]).map((eq) => (
              <button
                key={eq}
                type="button"
                className={`gcal-eq-btn ${equipmentFilter.includes(eq) ? 'active' : ''}`}
                onClick={() => onToggleEquipment(eq)}
              >
                {eq === 'Bảng trắng' ? 'Bảng' : eq}
              </button>
            ))}
        </div>

        {/* Clean 2-way View Switcher */}
        <div className="srf-view-toggle" role="tablist" aria-label="Chế độ xem phòng họp">
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'cards'}
            className={`srf-view-btn ${viewMode === 'cards' ? 'active' : ''}`}
            onClick={() => setViewMode('cards')}
          >
            <LayoutGrid size={12.5} />
            Danh sách
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'matrix'}
            className={`srf-view-btn ${viewMode === 'matrix' ? 'active' : ''}`}
            onClick={() => setViewMode('matrix')}
          >
            <CalendarRange size={12.5} />
            Bảng giờ
          </button>
        </div>
      </div>

      {/* 3A. Mode 1: Clean Room Cards */}
      {filteredBaseRooms.length === 0 ? (
        <div className="srf-empty">
          Không có phòng họp nào khớp bộ lọc tầng &amp; sức chứa hiện tại.
        </div>
      ) : viewMode === 'cards' ? (
        <div
          className="gcal-room-grid"
          style={{ maxHeight: maxListHeight, overflowY: 'auto', paddingRight: 2 }}
        >
          {sortedRooms.map(({ room, free, freeUntil, nextSlots }) => {
            const selected = selectedRoomId === room.id && free;
            return (
              <div
                key={room.id}
                role="button"
                tabIndex={disabled ? -1 : 0}
                aria-disabled={disabled}
                className={`gcal-room-card ${selected ? 'selected' : ''}`}
                style={{
                  opacity: free ? 1 : 0.78,
                  cursor: disabled ? 'default' : !free && nextSlots.length === 0 ? 'not-allowed' : 'pointer',
                }}
                onClick={() => {
                  if (disabled) return;
                  if (free) {
                    onSelectRoom(room.id);
                  } else if (nextSlots[0] !== undefined) {
                    handlePickRoomAndHour(room.id, nextSlots[0]);
                  }
                }}
                onKeyDown={(e) => {
                  if (disabled) return;
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (free) {
                      onSelectRoom(room.id);
                    } else if (nextSlots[0] !== undefined) {
                      handlePickRoomAndHour(room.id, nextSlots[0]);
                    }
                  }
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', gap: 6 }}>
                  <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)', display: 'inline-flex', alignItems: 'center', gap: 5, minWidth: 0 }}>
                    {selected && <Check size={13.5} style={{ color: 'var(--primary-text)', flexShrink: 0 }} />}
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {room.name}
                    </span>
                  </span>
                  <span style={{ fontSize: 11.5, color: 'var(--text-tertiary)', flexShrink: 0 }}>
                    {room.floor} · {room.seats} chỗ
                  </span>
                </div>

                <div style={{ fontSize: 11.5, color: 'var(--text-tertiary)', textAlign: 'left' }}>
                  {room.gear}
                </div>

                {free && freeUntil !== null ? (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', gap: 6, marginTop: 2 }}>
                    <span style={{ fontSize: 12, color: 'var(--success-fg)', fontWeight: 600 }}>
                      ● Trống {formatHourLabel(startHour)} – {formatHourLabel(freeUntil)}
                    </span>
                    {room.frequent && (
                      <span
                        style={{
                          fontSize: 10.5,
                          color: 'var(--text-tertiary)',
                          padding: '1px 6px',
                          borderRadius: 999,
                          background: 'var(--bg-subtle)',
                        }}
                      >
                        Thường dùng
                      </span>
                    )}
                  </div>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', gap: 6, flexWrap: 'wrap', marginTop: 2 }}>
                    <span style={{ fontSize: 11.5, color: 'var(--warning-fg)', fontWeight: 600 }}>
                      Bận lúc {formatHourLabel(startHour)}
                    </span>
                    {nextSlots.length > 0 ? (
                      <div style={{ display: 'inline-flex', gap: 4, flexWrap: 'wrap' }}>
                        {nextSlots.map((slot, idx) => (
                          <button
                            key={slot}
                            type="button"
                            disabled={disabled}
                            className="gcal-next-slot-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              handlePickRoomAndHour(room.id, slot);
                            }}
                          >
                            {idx === 0 ? `Đổi ${formatHourLabel(slot)}` : formatHourLabel(slot)}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <span style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>Kín lịch chiều nay</span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        /* 3B. Mode 2: Interactive 09h–17h Room × Hour Availability Matrix */
        <div className="srf-matrix-wrap">
          <div className="srf-matrix-legend">
            <span className="srf-legend-item">
              <span className="srf-legend-swatch free" /> Trống (bấm ô để chọn phòng &amp; giờ)
            </span>
            <span className="srf-legend-item">
              <span className="srf-legend-swatch selected" /> Đang chọn
            </span>
            <span className="srf-legend-item">
              <span className="srf-legend-swatch busy" /> Đã đặt
            </span>
          </div>

          <div className="srf-matrix-scroll" style={{ maxHeight: maxListHeight }}>
            <div className="srf-matrix-grid">
              {/* Header row */}
              <div className="srf-matrix-head-room">Phòng họp</div>
              {WORKING_HOURS.map((h) => {
                const isColActive = Math.floor(startHour) === h;
                return (
                  <button
                    key={h}
                    type="button"
                    disabled={disabled}
                    className={`srf-matrix-head-hour tabular ${isColActive ? 'active' : ''}`}
                    onClick={() => {
                      const slot = slotSummaries.find((s) => s.hour === h);
                      if (slot && slot.fitsInDay) handlePickSlotHour(h, slot.firstFreeId);
                    }}
                    title={`Chuyển sang khung ${formatHourLabel(h)}`}
                  >
                    {String(h).padStart(2, '0')}h
                  </button>
                );
              })}

              {/* Room rows */}
              {filteredBaseRooms.map((room) => {
                const isSelectedRoom = room.id === selectedRoomId;
                const selectedRoomFits = isSelectedRoom && isRoomFreeForWindow(room, startHour, duration);
                return (
                  <React.Fragment key={room.id}>
                    <div className={`srf-matrix-room-cell ${selectedRoomFits ? 'active' : ''}`}>
                      <span className="srf-matrix-room-name" title={room.name}>
                        {room.name}
                      </span>
                      <span className="srf-matrix-room-meta">
                        {room.floor.replace('Tầng ', 'T')} · {room.seats} chỗ
                      </span>
                    </div>

                    {WORKING_HOURS.map((h) => {
                      const hourBusy = !isRoomFreeForWindow(room, h, 1);
                      const fitsDuration = h + duration <= 18 && isRoomFreeForWindow(room, h, duration);
                      const inSelectedSpan =
                        selectedRoomFits &&
                        h >= Math.floor(startHour) &&
                        h < Math.ceil(startHour + duration);

                      const cellState = inSelectedSpan
                        ? 'selected'
                        : hourBusy
                          ? 'busy'
                          : fitsDuration
                            ? 'free'
                            : 'short';

                      return (
                        <button
                          key={h}
                          type="button"
                          disabled={disabled || hourBusy || !fitsDuration}
                          className={`srf-matrix-cell ${cellState}`}
                          onClick={() => handlePickRoomAndHour(room.id, h)}
                          title={
                            inSelectedSpan
                              ? `Đang chọn: ${room.name} · ${formatHourLabel(startHour)} – ${formatHourLabel(endHour)}`
                              : hourBusy
                                ? `${room.name} · Đã có lịch lúc ${formatHourLabel(h)}`
                                : !fitsDuration
                                  ? `${room.name} · Trống lúc ${formatHourLabel(h)} nhưng không đủ thời lượng ${Math.round(duration * 60)}p`
                                  : `Chọn ${room.name} lúc ${formatHourLabel(h)} – ${formatHourLabel(h + duration)}`
                          }
                        >
                          {inSelectedSpan ? <Check size={12} strokeWidth={2.8} /> : null}
                        </button>
                      );
                    })}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
