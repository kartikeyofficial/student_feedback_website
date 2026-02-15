$(document).ready(function () {
  const FEEDBACK_KEY = "btech_feedback_data";
  let currentFeedbackId = 0;

  if (sessionStorage.getItem("isLoggedIn") !== "true") {
    alert("You must be logged in to access the feedback form.");
    window.location.href = "index.html";
    return;
  }
  $("#display-username").text(sessionStorage.getItem("currentUsername"));

  $("#logout-btn").on("click", function () {
    sessionStorage.removeItem("isLoggedIn");
    sessionStorage.removeItem("currentUsername");
    window.location.href = "index.html";
  });

  function displayMessage(text, type) {
    $("#feedback-message")
      .text(text)
      .removeClass()
      .addClass(type)
      .slideDown(300)
      .delay(3000)
      .slideUp(300);
  }

  function getFeedbackArray() {
    const storedData = localStorage.getItem(FEEDBACK_KEY);
    return storedData ? JSON.parse(storedData) : [];
  }

  function saveFeedbackArray(array) {
    localStorage.setItem(FEEDBACK_KEY, JSON.stringify(array));
  }

  function loadFeedbackData(searchQuery = "") {
    const feedbackArray = getFeedbackArray();
    const $tbody = $("#feedback-table-body").empty();

    if (feedbackArray.length > 0) {
      const maxId = Math.max(...feedbackArray.map((f) => f.id));
      currentFeedbackId = maxId + 1;
    } else {
      currentFeedbackId = 1;
    }

    const filteredArray = feedbackArray.filter((feedback) => {
      if (!searchQuery) return true;
      const query = searchQuery.toLowerCase();
      return (
        feedback.studentId.toLowerCase().includes(query) ||
        feedback.subject.toLowerCase().includes(query) ||
        feedback.teacher.toLowerCase().includes(query)
      );
    });

    if (filteredArray.length === 0) {
      $tbody.append(
        '<tr><td colspan="6" style="text-align: center;">No feedback records found.</td></tr>'
      );
      return;
    }

    filteredArray.forEach((feedback) => {
      $tbody.append(`
                        <tr data-id="${feedback.id}">
                            <td>${feedback.id}</td>
                            <td>${feedback.studentId}</td>
                            <td>${feedback.studentName}</td>
                            <td>${feedback.course}</td>
                            <td>${feedback.semester}</td>
                            <td>${feedback.subject}</td>
                            <td>${feedback.teacher}</td>
                            <td>${feedback.subRating}/5</td>
                            <td>${feedback.comments}</td>
                            <td>
                                <button class="action-btn edit-btn" data-id="${feedback.id}">Edit</button>
                                <button class="action-btn delete-btn" data-id="${feedback.id}">Delete</button>
                            </td>
                        </tr>
                    `);
    });
  }

  $("#feedback-form").on("submit", function (e) {
    e.preventDefault();

    const feedbackId = $("#feedback-id").val();
    const feedbackArray = getFeedbackArray();

    const newFeedback = {
      studentId: $("#student-id").val().trim(),
      studentName: $("#student-name").val().trim(),
      course: $("#course").val().trim(),
      semester: $("#semester").val().trim(),
      subject: $("#subject").val(),
      teacher: $("#teacher").val().trim(),
      subRating: $('input[name="subject-rating"]:checked').val(),
      teachRating: $('input[name="teacher-rating"]:checked').val(),
      comments: $("#comments").val().trim(),
      timestamp: new Date().toLocaleString(),
    };

    if (feedbackId) {
      const index = feedbackArray.findIndex((f) => f.id == feedbackId);
      if (index !== -1) {
        feedbackArray[index] = { ...feedbackArray[index], ...newFeedback };
        displayMessage("Feedback updated successfully!", "success");
        $("#submit-btn").text("Submit New Feedback").removeClass("info");
        $("#feedback-id").val("");
      }
    } else {
      newFeedback.id = currentFeedbackId++;
      feedbackArray.push(newFeedback);
      displayMessage("New feedback created successfully!", "success");
    }

    saveFeedbackArray(feedbackArray);
    $("#feedback-form")[0].reset();
    loadFeedbackData();
  });

  $(document).on("click", ".edit-btn", function () {
    const idToEdit = $(this).data("id");
    const feedbackArray = getFeedbackArray();
    const feedback = feedbackArray.find((f) => f.id == idToEdit);

    if (feedback) {
      $("#feedback-id").val(feedback.id);
      $("#student-id").val(feedback.studentId);
      $("#student-name").val(feedback.studentName);
      $("#course").val(feedback.course);
      $("#semester").val(feedback.semester);
      $("#teacher").val(feedback.teacher);
      $("#subject").val(feedback.subject);
      $(
        'input[name="subject-rating"][value="' + feedback.subRating + '"]'
      ).prop("checked", true);
      $(
        'input[name="teacher-rating"][value="' + feedback.teachRating + '"]'
      ).prop("checked", true);
      $("#comments").val(feedback.comments);

      $("#submit-btn")
        .text("Update Feedback ID: " + feedback.id)
        .addClass("info");
      displayMessage("Editing record ID " + feedback.id, "info");

      $("html, body").animate(
        { scrollTop: $("#feedback-form").offset().top },
        500
      );
    }
  });

  $(document).on("click", ".delete-btn", function () {
    const idToDelete = $(this).data("id");
    if (
      confirm(
        "Are you sure you want to delete feedback record ID: " +
          idToDelete +
          "?"
      )
    ) {
      let feedbackArray = getFeedbackArray();
      feedbackArray = feedbackArray.filter((f) => f.id != idToDelete);
      saveFeedbackArray(feedbackArray);
      displayMessage("Record ID " + idToDelete + " deleted.", "error");
      loadFeedbackData();
    }
  });

  $("#search-btn").on("click", function () {
    const query = $("#search-input").val().trim();
    loadFeedbackData(query);
  });

  $("#search-input").on("keyup", function () {
    if ($(this).val().trim() === "") {
      loadFeedbackData("");
    }
  });

  loadFeedbackData();
});
