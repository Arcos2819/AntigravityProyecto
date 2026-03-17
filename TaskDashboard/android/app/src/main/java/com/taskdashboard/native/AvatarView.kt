package com.taskdashboard.native

import android.content.Context
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.Typeface
import android.view.View

class AvatarView(context: Context) : View(context) {
    var name: String = ""
        set(value) {
            field = value
            initials = extractInitials(value)
            bgColor = generateColorFromName(value)
            invalidate()
        }

    private var initials: String = ""
    private var bgColor: Int = Color.GRAY
    private val paint = Paint(Paint.ANTI_ALIAS_FLAG)
    private val textPaint = Paint(Paint.ANTI_ALIAS_FLAG)

    init {
        textPaint.color = Color.WHITE
        textPaint.textAlign = Paint.Align.CENTER
        textPaint.typeface = Typeface.DEFAULT_BOLD
    }

    override fun onDraw(canvas: Canvas) {
        super.onDraw(canvas)
        val radius = Math.min(width, height) / 2.0f
        val centerX = width / 2.0f
        val centerY = height / 2.0f

        // 1. Dibujar círculo con bgColor
        paint.color = bgColor
        canvas.drawCircle(centerX, centerY, radius, paint)

        // 2. Dibujar iniciales centradas
        if (initials.isNotEmpty()) {
            textPaint.textSize = radius * 0.8f
            val fontMetrics = textPaint.fontMetrics
            val baseline = centerY - (fontMetrics.ascent + fontMetrics.descent) / 2
            canvas.drawText(initials, centerX, baseline, textPaint)
        }
    }

    private fun extractInitials(name: String): String {
        return name.trim().split(" ")
            .filter { it.isNotEmpty() }
            .take(2)
            .mapNotNull { it.firstOrNull()?.uppercaseChar() }
            .joinToString("")
    }

    private fun generateColorFromName(name: String): Int {
        val hash = name.hashCode()
        val r = (hash and 0xFF0000 shr 16).coerceIn(80, 200)
        val g = (hash and 0x00FF00 shr 8).coerceIn(80, 200)
        val b = (hash and 0x0000FF).coerceIn(80, 200)
        return Color.rgb(r, g, b)
    }
}
